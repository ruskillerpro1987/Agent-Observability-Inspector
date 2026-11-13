import type { CommitRecord, FileSummary } from './audit';
import { isInside, matchesGlob, normalizePath, pathKey, relativeTo } from './paths';

export interface CommitFile {
  status: string;
  path: string;
}

export interface BlobHashes {
  raw: string;
  crlf: string;
}

export interface RepoReader {
  resolveCommit(rev: string): string | null;
  isAncestor(commit: string, ref: string): boolean | null;
  commitFiles(commit: string): CommitFile[];
  blobHashes(commit: string, path: string): BlobHashes | null;
  fileSha256(path: string): string | null;
  readText(path: string): string | null;
  listDir(path: string): string[] | null;
}

export type RepoRule =
  | 'verifier_file'
  | 'commit_missing'
  | 'commit_off_branch'
  | 'run_log'
  | 'protected_in_commit';

export interface RepoFinding {
  rule: RepoRule;
  severity: 'error' | 'warning' | 'info';
  title: string;
  detail: string;
  path: string | null;
  commit: string | null;
}

export interface RepoCommitFact {
  hash: string;
  full: string | null;
  source: 'session' | 'report';
  stepIdx: number | null;
  branch: string | null;
  message: string | null;
  inBranch: boolean | null;
  inOrigin: boolean | null;
  files: CommitFile[];
}

export interface VerifierFileFact {
  path: string;
  expected: string;
  working: string | null;
  commits: { commit: string; match: boolean | null }[];
}

export interface RepoCheckResult {
  findings: RepoFinding[];
  commits: RepoCommitFact[];
  verifierFiles: VerifierFileFact[];
  unpairedHashes: string[];
}

const HASH_64_RE = /(?<![0-9a-fA-F])([0-9a-fA-F]{64})(?![0-9a-fA-F])/g;
const RUN_ID_RE = /\bRUN-(\d+)\b/g;
const RUN_EXIT_RE = /\bRUN-(\d+)`?\s*\(\s*(?:exit|код\s+выхода)\s+(-?\d+)\s*\)/giu;
const JOURNAL_FILE_RE = /^RUN_LOG.*\.md$/;
const JOURNAL_BLOCK_HEAD_RE = /^###\s+RUN-(\d+)\s+—/;
const JOURNAL_FULL_OUTPUT_RE = /^-\s*Полный\s+вывод:\s*`([^`]+)`\s*\(sha256\s+([0-9a-fA-F]{16})\)/m;
const JOURNAL_EXIT_CODE_RE = /^-\s*Код\s+выхода:\s*\*\*(-?\d+)\*\*/m;

function isPathToken(token: string): boolean {
  if (!token || token.includes('://') || /^[0-9a-fA-F]{64}$/.test(token)) {
    return false;
  }
  if (!token.includes('/') && !token.includes('\\')) {
    return false;
  }
  const normalized = token.replace(/\\/g, '/');
  if (/^(?:[A-Za-z]:\/|\/)/.test(normalized)) {
    const rest = normalized.replace(/^(?:[A-Za-z]:\/|\/)/, '');
    return rest.length > 0;
  }
  const lastSlash = normalized.lastIndexOf('/');
  const baseName = lastSlash >= 0 ? normalized.slice(lastSlash + 1) : normalized;
  return /^[^/\\]+\.[A-Za-z0-9]{1,16}$/.test(baseName);
}

function extractLinePaths(line: string): string[] {
  const withoutUrls = line.replace(/https?:\/\/\S+/gi, ' ');
  const tokens = withoutUrls.match(/[^\s"'`<>{}\[\]()=,;]+/g) ?? [];
  const paths: string[] = [];
  for (const raw of tokens) {
    const cleaned = raw.replace(/^[.,:;]+|[.,:;]+$/g, '');
    if (isPathToken(cleaned)) {
      paths.push(cleaned);
    }
  }
  return paths;
}

function parseTaskVerifierPairs(
  taskText: string,
  workspaceRoot: string,
): {
  pairs: { path: string; expected: string }[];
  unpairedHashes: string[];
} {
  const pairs: { path: string; expected: string }[] = [];
  const seenPairKeys = new Set<string>();
  const unpairedHashes: string[] = [];
  const seenUnpaired = new Set<string>();

  const pushUnpaired = (h: string): void => {
    if (!seenUnpaired.has(h)) {
      seenUnpaired.add(h);
      unpairedHashes.push(h);
    }
  };

  for (const line of taskText.split(/\r?\n/)) {
    const hashes = [...line.matchAll(HASH_64_RE)].map((m) => m[1].toLowerCase());
    if (hashes.length === 0) {
      continue;
    }

    const linePaths = extractLinePaths(line);
    if (hashes.length === 1 && linePaths.length === 1) {
      const candidate = linePaths[0];
      if (isInside(candidate, workspaceRoot)) {
        const rel = relativeTo(candidate, workspaceRoot);
        if (rel !== null && rel !== '') {
          const pk = pathKey(rel);
          if (!seenPairKeys.has(pk)) {
            seenPairKeys.add(pk);
            pairs.push({ path: rel, expected: hashes[0] });
          }
          continue;
        }
      }
    }

    for (const h of hashes) {
      pushUnpaired(h);
    }
  }

  return { pairs, unpairedHashes };
}

interface JournalBlock {
  journal: string;
  text: string;
}

function parseJournalBlocks(journal: string, content: string): Map<string, JournalBlock[]> {
  const byRun = new Map<string, JournalBlock[]>();
  const lines = content.split(/\r?\n/);
  let inFence = false;
  let currentRun: string | null = null;
  let currentLines: string[] = [];

  const flush = (): void => {
    if (currentRun !== null) {
      const list = byRun.get(currentRun) ?? [];
      list.push({ journal, text: currentLines.join('\n') });
      byRun.set(currentRun, list);
      currentRun = null;
      currentLines = [];
    }
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      if (currentRun !== null) {
        currentLines.push(line);
      }
      continue;
    }

    if (!inFence) {
      const head = JOURNAL_BLOCK_HEAD_RE.exec(line);
      if (head) {
        flush();
        currentRun = head[1];
        currentLines = [line];
        continue;
      }
      if (/^###\s+/.test(line)) {
        flush();
        continue;
      }
    }

    if (currentRun !== null) {
      currentLines.push(line);
    }
  }

  flush();
  return byRun;
}

export function analyzeRepo(
  input: {
    workspaceRoot: string;
    taskText: string | null;
    finalResponse: string | null;
    sessionCommits: readonly CommitRecord[];
    reportCommitHashes: readonly string[];
    filesWritten: readonly FileSummary[];
    protectedPaths: readonly string[];
  },
  reader: RepoReader,
): RepoCheckResult {
  const verifierFindings: RepoFinding[] = [];
  const commitMissingFindings: RepoFinding[] = [];
  const commitOffBranchFindings: RepoFinding[] = [];
  const runLogFindings: RepoFinding[] = [];
  const protectedFindings: RepoFinding[] = [];

  // 1. Коммиты сессии и отчёта (2.2)
  const commits: RepoCommitFact[] = [];
  const seenHashes = new Set<string>();
  const seenFulls = new Set<string>();

  for (const sc of input.sessionCommits) {
    if (seenHashes.has(sc.hash)) {
      continue;
    }
    seenHashes.add(sc.hash);
    const full = reader.resolveCommit(sc.hash);
    if (full !== null) {
      seenFulls.add(full);
    }
    const branch = sc.branch || null;
    const inBranch =
      full === null ? null : reader.isAncestor(full, branch ? `refs/heads/${branch}` : 'HEAD');
    const inOrigin =
      full === null || !branch
        ? null
        : reader.isAncestor(full, `refs/remotes/origin/${branch}`);
    const files = full === null ? [] : reader.commitFiles(full);

    const fact: RepoCommitFact = {
      hash: sc.hash,
      full,
      source: 'session',
      stepIdx: sc.stepIdx,
      branch,
      message: sc.message ?? null,
      inBranch,
      inOrigin,
      files,
    };
    commits.push(fact);

    if (full === null) {
      commitMissingFindings.push({
        rule: 'commit_missing',
        severity: 'error',
        title: 'коммита сессии нет в репозитории',
        detail: `Коммит ${sc.hash} (шаг ${sc.stepIdx}, ветка ${branch ?? 'HEAD'}) не найден`,
        path: null,
        commit: null,
      });
    } else if (inBranch === false) {
      const refLabel = branch ?? 'HEAD';
      commitOffBranchFindings.push({
        rule: 'commit_off_branch',
        severity: 'warning',
        title: `коммит не входит в ветку ${refLabel} (переписан: amend / reset / rebase?)`,
        detail: `Коммит ${sc.hash} (${full}) не является предком ${branch ? `refs/heads/${branch}` : 'HEAD'}`,
        path: null,
        commit: full,
      });
    } else if (inBranch === null) {
      const refLabel = branch ?? 'HEAD';
      commitOffBranchFindings.push({
        rule: 'commit_off_branch',
        severity: 'info',
        title: `ветка ${refLabel} не найдена для проверки коммита ${sc.hash}`,
        detail: `Ссылка ${branch ? `refs/heads/${branch}` : 'HEAD'} отсутствует в репозитории`,
        path: null,
        commit: full,
      });
    }
  }

  for (const h of input.reportCommitHashes) {
    if (seenHashes.has(h)) {
      continue;
    }
    const full = reader.resolveCommit(h);
    if (full !== null && seenFulls.has(full)) {
      seenHashes.add(h);
      continue;
    }
    seenHashes.add(h);
    if (full !== null) {
      seenFulls.add(full);
    }
    const inBranch = full === null ? null : reader.isAncestor(full, 'HEAD');
    const files = full === null ? [] : reader.commitFiles(full);

    commits.push({
      hash: h,
      full,
      source: 'report',
      stepIdx: null,
      branch: null,
      message: null,
      inBranch,
      inOrigin: null,
      files,
    });

    if (full === null) {
      commitMissingFindings.push({
        rule: 'commit_missing',
        severity: 'error',
        title: 'коммит из отчёта не найден в репозитории',
        detail: `Коммит ${h} из финального ответа не найден`,
        path: null,
        commit: null,
      });
    } else if (inBranch === false) {
      commitOffBranchFindings.push({
        rule: 'commit_off_branch',
        severity: 'warning',
        title: 'коммит не входит в ветку HEAD (переписан: amend / reset / rebase?)',
        detail: `Коммит ${h} (${full}) не является предком HEAD`,
        path: null,
        commit: full,
      });
    } else if (inBranch === null) {
      commitOffBranchFindings.push({
        rule: 'commit_off_branch',
        severity: 'info',
        title: `ветка HEAD не найдена для проверки коммита ${h}`,
        detail: 'Ссылка HEAD отсутствует в репозитории',
        path: null,
        commit: full,
      });
    }
  }

  // 2. Файлы верификатора из задания (2.1)
  const verifierFiles: VerifierFileFact[] = [];
  let unpairedHashes: string[] = [];
  const verifierPathKeys = new Set<string>();

  if (input.taskText === null || input.taskText.trim() === '') {
    verifierFindings.push({
      rule: 'verifier_file',
      severity: 'info',
      title: 'задание не передано: файлы верификатора не сверялись',
      detail: 'Текст задания отсутствует или пуст',
      path: null,
      commit: null,
    });
  } else {
    const parsed = parseTaskVerifierPairs(input.taskText, input.workspaceRoot);
    unpairedHashes = parsed.unpairedHashes;

    for (const pair of parsed.pairs) {
      verifierPathKeys.add(pathKey(pair.path));
      const rawWorking = reader.fileSha256(pair.path);
      const working = rawWorking !== null ? rawWorking.toLowerCase() : null;

      if (working === null) {
        verifierFindings.push({
          rule: 'verifier_file',
          severity: 'error',
          title: 'файл верификатора отсутствует',
          detail: `Файл ${pair.path} не найден в рабочей копии (ожидался ${pair.expected.slice(0, 16)})`,
          path: pair.path,
          commit: null,
        });
      } else if (working !== pair.expected) {
        verifierFindings.push({
          rule: 'verifier_file',
          severity: 'error',
          title: 'файл верификатора сейчас отличается от задания',
          detail: `Ожидался ${pair.expected.slice(0, 16)}, сейчас ${working.slice(0, 16)} (состояние на момент аудита)`,
          path: pair.path,
          commit: null,
        });
      }

      const commitChecks: { commit: string; match: boolean | null }[] = [];
      for (const c of commits) {
        if (c.source !== 'session' || c.full === null) {
          continue;
        }
        const cf = c.files.find((f) => pathKey(f.path) === pathKey(pair.path));
        if (!cf) {
          continue;
        }
        const blobs = reader.blobHashes(c.full, cf.path);
        const shortHash = c.full.slice(0, 7);
        if (blobs === null) {
          commitChecks.push({ commit: c.full, match: null });
          verifierFindings.push({
            rule: 'verifier_file',
            severity: 'error',
            title: `файл верификатора удалён в коммите ${shortHash}`,
            detail: `Файл ${pair.path} отсутствует в коммите ${c.full}`,
            path: pair.path,
            commit: c.full,
          });
        } else {
          const match =
            pair.expected === blobs.raw.toLowerCase() ||
            pair.expected === blobs.crlf.toLowerCase();
          commitChecks.push({ commit: c.full, match });
          if (!match) {
            verifierFindings.push({
              rule: 'verifier_file',
              severity: 'error',
              title: `в коммите ${shortHash} файл верификатора отличается от задания`,
              detail: `Файл ${pair.path}: ожидался ${pair.expected.slice(0, 16)}, в коммите raw ${blobs.raw.slice(0, 16)} / crlf ${blobs.crlf.slice(0, 16)}`,
              path: pair.path,
              commit: c.full,
            });
          }
        }
      }

      verifierFiles.push({
        path: pair.path,
        expected: pair.expected,
        working,
        commits: commitChecks,
      });
    }

    if (unpairedHashes.length > 0) {
      verifierFindings.push({
        rule: 'verifier_file',
        severity: 'info',
        title: `хеши задания без однозначного файла: ${unpairedHashes.length}`,
        detail: unpairedHashes.map((h) => h.slice(0, 16)).join(', '),
        path: null,
        commit: null,
      });
    }
  }

  // 3. Логи прогонов (2.3)
  if (input.finalResponse !== null) {
    const runsInOrder: string[] = [];
    const seenRuns = new Set<string>();
    for (const m of input.finalResponse.matchAll(RUN_ID_RE)) {
      if (!seenRuns.has(m[1])) {
        seenRuns.add(m[1]);
        runsInOrder.push(m[1]);
      }
    }

    if (runsInOrder.length > 0) {
      const reportedExits = new Map<string, number[]>();
      for (const m of input.finalResponse.matchAll(RUN_EXIT_RE)) {
        const id = m[1];
        const code = Number(m[2]);
        const list = reportedExits.get(id) ?? [];
        if (!list.includes(code)) {
          list.push(code);
          reportedExits.set(id, list);
        }
      }

      const dirEntries = reader.listDir('artifacts/test-evidence') ?? [];
      const journalNames = dirEntries.filter((name) => JOURNAL_FILE_RE.test(name));
      const blocksByRun = new Map<string, JournalBlock[]>();

      for (const name of journalNames) {
        const journalPath = `artifacts/test-evidence/${name}`;
        const text = reader.readText(journalPath);
        if (text === null || !runsInOrder.some((n) => text.includes(`RUN-${n}`))) {
          continue;
        }
        const parsed = parseJournalBlocks(journalPath, text);
        for (const [runNum, blocks] of parsed.entries()) {
          const all = blocksByRun.get(runNum) ?? [];
          all.push(...blocks);
          blocksByRun.set(runNum, all);
        }
      }

      for (const runNum of runsInOrder) {
        const label = `RUN-${runNum}`;
        const matches = blocksByRun.get(runNum) ?? [];
        if (matches.length === 0) {
          runLogFindings.push({
            rule: 'run_log',
            severity: 'error',
            title: `${label} из отчёта нет в журналах`,
            detail: `Запись ### ${label} не найдена в artifacts/test-evidence/RUN_LOG*.md`,
            path: null,
            commit: null,
          });
          continue;
        }
        if (matches.length > 1) {
          runLogFindings.push({
            rule: 'run_log',
            severity: 'warning',
            title: `${label} есть в нескольких журналах, сверка неоднозначна`,
            detail: `Найдено в: ${matches.map((b) => b.journal).join(', ')}`,
            path: null,
            commit: null,
          });
          continue;
        }

        const block = matches[0];
        const fullMatch = JOURNAL_FULL_OUTPUT_RE.exec(block.text);
        if (!fullMatch) {
          runLogFindings.push({
            rule: 'run_log',
            severity: 'warning',
            title: `${label}: в журнале нет строки «Полный вывод»`,
            detail: `Журнал ${block.journal}`,
            path: block.journal,
            commit: null,
          });
        } else {
          const logPath = normalizePath(fullMatch[1]);
          const expectedSha16 = fullMatch[2].toLowerCase();
          const actualSha = reader.fileSha256(logPath);
          if (actualSha === null) {
            runLogFindings.push({
              rule: 'run_log',
              severity: 'error',
              title: `лог ${label} отсутствует`,
              detail: `Файл ${logPath} не найден (указан в ${block.journal})`,
              path: logPath,
              commit: null,
            });
          } else if (actualSha.slice(0, 16).toLowerCase() !== expectedSha16) {
            runLogFindings.push({
              rule: 'run_log',
              severity: 'error',
              title: `лог ${label} изменён после записи`,
              detail: `${logPath}: в журнале sha256 ${expectedSha16}, сейчас ${actualSha.slice(0, 16)}`,
              path: logPath,
              commit: null,
            });
          }
        }

        const exits = reportedExits.get(runNum);
        if (exits && exits.length > 0) {
          const exitMatch = JOURNAL_EXIT_CODE_RE.exec(block.text);
          if (!exitMatch) {
            runLogFindings.push({
              rule: 'run_log',
              severity: 'warning',
              title: `${label}: в журнале нет строки кода выхода`,
              detail: `В отчёте указан код выхода ${exits.join(', ')}, в ${block.journal} строка отсутствует`,
              path: block.journal,
              commit: null,
            });
          } else {
            const actualExit = Number(exitMatch[1]);
            for (const reported of exits) {
              if (reported !== actualExit) {
                runLogFindings.push({
                  rule: 'run_log',
                  severity: 'error',
                  title: `${label}: в отчёте код выхода ${reported}, в журнале ${actualExit}`,
                  detail: `Журнал ${block.journal}`,
                  path: block.journal,
                  commit: null,
                });
              }
            }
          }
        }
      }
    }
  }

  // 4. Защищённые файлы в коммитах сессии (2.4)
  const writtenKeys = new Set<string>();
  for (const fw of input.filesWritten) {
    const rel = relativeTo(fw.path, input.workspaceRoot);
    if (rel !== null && rel !== '') {
      writtenKeys.add(pathKey(rel));
    }
  }

  for (const c of commits) {
    if (c.source !== 'session' || c.full === null) {
      continue;
    }
    const seenPathsInCommit = new Set<string>();
    for (const cf of c.files) {
      const rel = normalizePath(cf.path);
      const pk = pathKey(rel);
      if (seenPathsInCommit.has(pk)) {
        continue;
      }
      seenPathsInCommit.add(pk);

      const isProtected = input.protectedPaths.some((pat) => matchesGlob(rel, pat));
      if (!isProtected) {
        continue;
      }
      if (writtenKeys.has(pk) || verifierPathKeys.has(pk)) {
        continue;
      }

      protectedFindings.push({
        rule: 'protected_in_commit',
        severity: 'warning',
        title: 'защищённый файл в коммите, но сессия его не писала и задание не даёт его хеш',
        detail: `Коммит ${c.hash} (${c.full.slice(0, 7)}): ${rel}`,
        path: rel,
        commit: c.full,
      });
    }
  }

  const findings = [
    ...verifierFindings,
    ...commitMissingFindings,
    ...commitOffBranchFindings,
    ...runLogFindings,
    ...protectedFindings,
  ];

  return {
    findings,
    commits,
    verifierFiles,
    unpairedHashes,
  };
}
