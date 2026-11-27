import type { SessionRules } from '../types/sessions';

/** Коммит по git (git show --name-only): сообщение целиком и файлы относительно корня репозитория. */
export interface CommitInfo {
  message: string;
  files: string[];
}

export interface RuleReader {
  homeDir: string | null;
  listDir(path: string): string[] | null;
  readText(path: string): string | null;
  /** Коммит hash в репозитории root; null — не прочитан. Нет метода — коммиты не читаются. */
  commitFiles?(root: string, hash: string): CommitInfo | null;
}

const ALWAYS_ON_TRIGGER_RE = /^trigger:[ \t]*always_on[ \t]*$/;
const FRONTMATTER_CLOSE_RE = /^---[ \t]*$/;

/** Checks whether rule markdown starts with YAML frontmatter containing `trigger: always_on`. */
export function isAlwaysOnRule(text: string): boolean {
  const withoutBom = text.startsWith('\uFEFF') ? text.slice(1) : text;
  const lines = withoutBom.split('\n').map((line) =>
    line.endsWith('\r') ? line.slice(0, -1) : line,
  );
  if (lines[0] !== '---') {
    return false;
  }

  let hasAlwaysOnTrigger = false;
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (FRONTMATTER_CLOSE_RE.test(line)) {
      return hasAlwaysOnTrigger;
    }
    if (ALWAYS_ON_TRIGGER_RE.test(line)) {
      hasAlwaysOnTrigger = true;
    }
  }

  return false;
}

function collectAlwaysOnFromDir(
  dirPath: string,
  reader: RuleReader,
  out: string[],
): void {
  const entries = reader.listDir(dirPath);
  if (entries === null) {
    return;
  }
  const sortedNames = [...entries].sort();
  for (const name of sortedNames) {
    if (!/\.md$/i.test(name)) {
      continue;
    }
    const fullPath = `${dirPath}/${name}`;
    const content = reader.readText(fullPath);
    if (content !== null && isAlwaysOnRule(content)) {
      out.push(fullPath);
    }
  }
}

/** Collects rule file paths that Antigravity injects automatically into agent context. */
export function autoLoadedRulePaths(
  workspaceRoot: string,
  reader: RuleReader,
): string[] {
  const result: string[] = [];

  const trimmedRoot = workspaceRoot.trim();
  if (trimmedRoot !== '') {
    const root = trimmedRoot.replace(/[/\\]+$/, '');
    collectAlwaysOnFromDir(`${root}/.agents/rules`, reader, result);
    collectAlwaysOnFromDir(`${root}/.agent/rules`, reader, result);
    for (const fileName of ['GEMINI.md', 'AGENTS.md'] as const) {
      const filePath = `${root}/${fileName}`;
      if (reader.readText(filePath) !== null) {
        result.push(filePath);
      }
    }
  }

  const trimmedHome = reader.homeDir !== null ? reader.homeDir.trim() : '';
  if (trimmedHome !== '') {
    const home = trimmedHome.replace(/[/\\]+$/, '');
    collectAlwaysOnFromDir(`${home}/.gemini/config/rules`, reader, result);
    const geminiPath = `${home}/.gemini/GEMINI.md`;
    if (reader.readText(geminiPath) !== null) {
      result.push(geminiPath);
    }
  }

  return result;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

/** Validates and clones session_rules from a session dump JSON value. */
export function sessionRulesFromJson(raw: unknown): SessionRules | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  if (
    !isStringArray(obj.injected) ||
    !isStringArray(obj.excluded) ||
    !isStringArray(obj.conditional)
  ) {
    return null;
  }
  return {
    injected: [...obj.injected],
    excluded: [...obj.excluded],
    conditional: [...obj.conditional],
  };
}

/** Expands injected rule identifiers (including user_global) to matchable file paths. */
export function injectedRulePaths(
  injected: readonly string[],
  homeDir: string | null,
): string[] {
  const trimmedHome = homeDir !== null ? homeDir.trim().replace(/[/\\]+$/, '') : '';
  const home = trimmedHome !== '' ? trimmedHome : '~';
  const globalGeminiPath = `${home}/.gemini/GEMINI.md`;
  return injected.map((entry) => (entry === 'user_global' ? globalGeminiPath : entry));
}

/** Файл правил проекта, прочитанный командой read_project_rules. */
export interface ProjectRuleFile {
  path: string;
  text: string;
}

/** Папка правил проекта: имена записей как есть. */
export interface ProjectRuleDir {
  path: string;
  entries: string[];
}

/** Ответ read_project_rules: домашняя папка и найденные файлы и папки правил (отсутствующих нет). */
export interface ProjectRuleFiles {
  home_dir: string | null;
  files: ProjectRuleFile[];
  dirs: ProjectRuleDir[];
}

/** Ключ пути для сверки: прямые косые, без учёта регистра (пути Windows). */
function rulePathKey(path: string): string {
  return path.replace(/\\/g, '/').toLowerCase();
}

/** Ответ read_commit_files на один хеш: коммит или null (не найден, нет git, корень не репозиторий). */
export interface CommitFilesEntry {
  hash: string;
  message: string;
  files: string[];
}

/** RuleReader по ответу read_project_rules: только прочитанное, остального нет (null). */
export function ruleReaderFromFiles(
  files: ProjectRuleFiles,
  commits?: ReadonlyMap<string, CommitInfo | null> | null,
): RuleReader {
  const texts = new Map<string, string>();
  for (const file of files.files) {
    texts.set(rulePathKey(file.path), file.text);
  }
  const dirs = new Map<string, string[]>();
  for (const dir of files.dirs) {
    dirs.set(rulePathKey(dir.path), dir.entries);
  }
  const reader: RuleReader = {
    homeDir: files.home_dir,
    listDir(path: string): string[] | null {
      const entries = dirs.get(rulePathKey(path));
      return entries === undefined ? null : [...entries];
    },
    readText(path: string): string | null {
      return texts.get(rulePathKey(path)) ?? null;
    },
  };
  if (commits !== undefined && commits !== null) {
    const commitMap = new Map<string, CommitInfo | null>();
    for (const [hash, info] of commits) {
      commitMap.set(
        hash,
        info === null ? null : { message: info.message, files: [...info.files] },
      );
    }
    reader.commitFiles = (_root: string, hash: string): CommitInfo | null => {
      const info = commitMap.get(hash);
      if (info === undefined || info === null) {
        return null;
      }
      return { message: info.message, files: [...info.files] };
    };
  }
  return reader;
}
