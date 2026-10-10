#!/usr/bin/env node
// Гейт приёмки задачи. «Готово» решает этот скрипт по git и RUN_LOG, а не отчёт агента.
// Usage:
//   node scripts/evidence.mjs --label "verify TASK-NNN" -- "node scripts/verify_task.mjs --base <BASE>"
//   [--head <SHA>] [--solo] [--json]
//   --base  коммит непосредственно перед первым коммитом задачи
//   --solo  одиночная сессия: без проверки ролей и красного гейта, с пометкой «роли не разделены»
// Проверяет:
//   1. роли (check_roles) — кроме --solo;
//   2. КРАСНЫЙ гейт: на последнем коммите tester до первого коммита builder есть прогон полного набора тестов
//      на чистом дереве, тесты упали на проверках (failed > 0), а не на сборке/импорте;
//   3. ЗЕЛЁНЫЙ гейт: на последнем коммите с кодом (F) прогон каждого набора из evidence.config.json — exit 0,
//      0 failed, passed >= min_tests; плюс каждая команда из verify.required_commands — exit 0;
//   4. capture: <SUITE>_RESULTS.md снят на F и проходит те же условия;
//   5. мутации: на каждый изменённый файл кода есть KILLED на F, нет SURVIVED на F
//      (исключение — трейлер "Mutation-Exempt: <путь> — <причина>" в коммите задачи);
//   6. целостность: sha256 файлов runs/RUN-NNN.log совпадает с записями RUN_LOG.
// Итог засчитывается только при запуске через evidence.mjs (иначе exit 3).
// Коды выхода: 0 TASK DONE · 1 TASK NOT DONE · 2 ошибка использования · 3 запуск вне evidence.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  ROOT, RUN_LOG, EVIDENCE_DIR, loadConfig, readText, parseTestOutput, sha256, globMatch, DEFAULT_VERIFY,
} from './_evidence_lib.mjs';

const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(n); return i === -1 ? undefined : argv[i + 1]; };
const usage = (m) => {
  if (m) console.error(`[verify] ${m}`);
  console.error('usage: node scripts/verify_task.mjs --base <SHA> [--head <SHA>] [--solo] [--json]');
  process.exit(2);
};
const gitR = (args) => spawnSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const git = (args) => { const r = gitR(args); if (r.status !== 0) usage(`git ${args.join(' ')}: ${(r.stderr || '').trim()}`); return r.stdout.trim(); };

const base = opt('--base');
const headRef = opt('--head') || 'HEAD';
const solo = argv.includes('--solo');
if (!base) usage('не задан --base');
for (const ref of [base, headRef]) if (gitR(['rev-parse', '--verify', `${ref}^{commit}`]).status !== 0) usage(`неизвестный коммит: ${ref}`);
if (gitR(['merge-base', '--is-ancestor', base, headRef]).status !== 0) usage('--base не является предком --head');

const config = loadConfig();
const vcfg = { ...DEFAULT_VERIFY, ...(config.verify || {}) };
const roleTrailer = 'Role';
const checks = [];
const add = (ok, title, detail = '') => checks.push({ ok, title, detail });
const warnings = [];

// ---------- коммиты задачи ----------
const commits = git(['rev-list', '--reverse', '--topo-order', `${base}..${headRef}`]).split('\n').filter(Boolean).map((sha) => {
  const role = git(['log', '-1', `--format=%(trailers:key=${roleTrailer},valueonly,separator=%x2C)`, sha]).split(',')[0]?.trim().toLowerCase() || null;
  const files = git(['diff-tree', '--no-commit-id', '-r', '--name-only', '--root', sha]).split('\n').filter(Boolean);
  return { sha, short: sha.slice(0, 7), role, files, subject: git(['log', '-1', '--format=%s', sha]) };
});
if (commits.length === 0) usage('в диапазоне BASE..HEAD нет коммитов');
const isCode = (f) => !globMatch(f, vcfg.non_code);
const codeCommits = commits.filter((c) => c.files.some(isCode));
if (codeCommits.length === 0) usage('в задаче нет изменений кода или тестов — проверять нечего');
const F = codeCommits[codeCommits.length - 1];
const sameCommit = (shortSha, full) => !!shortSha && full.startsWith(shortSha);
// Коммиты после F меняют только non_code, поэтому код на них идентичен F.
const codeOfF = commits.slice(commits.indexOf(F));
const onCodeOfF = (shortSha) => codeOfF.some((c) => sameCommit(shortSha, c.sha));

// ---------- разбор RUN_LOG ----------
if (!fs.existsSync(RUN_LOG)) usage(`нет ${path.relative(ROOT, RUN_LOG)}`);
const logText = readText(RUN_LOG);
const blocks = logText.split(/^(?=### )/m).filter((b) => b.startsWith('### '));
const runs = new Map();
const muts = [];
for (const b of blocks) {
  const id = (b.match(/^### (RUN-\d+|MUT-\d+)/) || [])[1];
  if (!id) continue;
  if (id.startsWith('RUN-')) {
    const head = (b.match(/- HEAD: `([0-9a-f]+)`/) || [])[1];
    const dirty = Number((b.match(/изменённых отслеживаемых файлов: (\d+)/) || [])[1] ?? NaN);
    const untracked = Number((b.match(/неотслеживаемых в watch_paths: (\d+)/) || [])[1] ?? NaN);
    const command = (b.match(/- Команда: `(.*)`/) || [])[1] ?? '';
    const code = Number((b.match(/- Код выхода: \*\*(\d+)\*\*/) || [])[1] ?? NaN);
    const raw = b.match(/- Полный вывод: `([^`]+)` \(sha256 ([0-9a-f]+)\)/);
    const label = (b.match(/^### RUN-\d+(?: — (.*))?$/m) || [])[1] || '';
    runs.set(id, { id, head, dirty, untracked, command, code, rawFile: raw?.[1], rawSha: raw?.[2], label });
  } else if (/— итог/.test(b.split('\n')[0])) {
    const file = (b.match(/- Файл: `([^`]+)`/) || [])[1];
    const verdict = (b.match(/\*\*Вердикт: (\w+)/) || [])[1];
    const baseline = (b.match(/baseline (RUN-\d+)/) || [])[1];
    muts.push({ id, file, verdict, baseline });
  }
}

// Целостность полного вывода.
const rawCache = new Map();
const rawOf = (run) => {
  if (rawCache.has(run.id)) return rawCache.get(run.id);
  let res = { ok: false, text: '' };
  if (run.rawFile) {
    const p = path.join(ROOT, run.rawFile);
    if (fs.existsSync(p)) {
      const text = fs.readFileSync(p, 'utf8');
      res = { ok: sha256(text).startsWith(run.rawSha), text };
    }
  }
  rawCache.set(run.id, res);
  return res;
};
const clean = (r) => r.dirty === 0 && r.untracked === 0;
const norm = (s) => s.trim().replace(/\s+/g, ' ');
const runsOn = (commit, cmd) => [...runs.values()].filter((r) => sameCommit(r.head, commit.sha) && norm(r.command) === norm(cmd) && clean(r));
const runsOnF = (cmd) => [...runs.values()].filter((r) => onCodeOfF(r.head) && norm(r.command) === norm(cmd) && clean(r));
const suites = config.suites;

// ---------- 1. роли ----------
if (solo) {
  warnings.push('режим --solo: роли не разделены, независимость не заявляется');
} else {
  const cr = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'check_roles.mjs'), '--base', base, '--head', headRef, '--json'], { cwd: ROOT, encoding: 'utf8' });
  let parsed = null;
  try { parsed = JSON.parse(cr.stdout); } catch { /* ниже */ }
  if (!parsed) add(false, 'Роли (check_roles)', `check_roles не выполнился: ${(cr.stderr || cr.stdout).trim().split('\n')[0]}`);
  else {
    add(parsed.ok, 'Роли (check_roles)', parsed.ok ? `ROLES OK, ${parsed.commits.length} коммитов` : parsed.violations.join('; '));
    for (const w of parsed.warnings) warnings.push(w);
  }
}

// ---------- 2. красный гейт ----------
if (!solo) {
  const firstBuilder = commits.findIndex((c) => c.role === 'builder');
  const testerBefore = commits.slice(0, firstBuilder === -1 ? commits.length : firstBuilder).filter((c) => c.role === 'tester');
  if (firstBuilder === -1) add(false, 'Красный гейт', 'нет ни одного коммита builder');
  else if (testerBefore.length === 0) add(false, 'Красный гейт', 'нет коммита tester до первого коммита builder — тесты написаны не до реализации');
  else {
    const T = testerBefore[testerBefore.length - 1];
    // Тесты после T не менялись → число тестов на красном должно совпасть с зелёным на F.
    const testsChangedAfterT = commits.slice(commits.indexOf(T) + 1).some((c) => c.role === 'tester');
    const LOAD_ERR = /ERR_MODULE_NOT_FOUND|Cannot find module|Cannot find package|does not provide an export named|ModuleNotFoundError|ImportError: cannot import|No module named/;
    for (const s of suites) {
      const greenTotal = (() => {
        const g = runsOnF(s.command).map((r) => rawOf(r)).filter((x) => x.ok).map((x) => parseTestOutput(x.text, s)).find((p) => p.parsed && p.failed === 0);
        return g ? g.passed : null;
      })();
      const cand = runsOn(T, s.command);
      const why = [];
      const good = cand.find((r) => {
        const raw = rawOf(r);
        if (!raw.ok) { why.push(`${r.id}: вывод изменён`); return false; }
        if (r.code === 0) { why.push(`${r.id}: зелёный`); return false; }
        const p = parseTestOutput(raw.text, s);
        if (!p.parsed || p.failed === 0 || p.errors > 0) { why.push(`${r.id}: итог не распознан или ошибки`); return false; }
        if (LOAD_ERR.test(raw.text)) { why.push(`${r.id}: упал на загрузке/импорте модуля, а не на проверках — нужен CONTRACT-STUB`); return false; }
        const total = p.passed + p.failed;
        if (!testsChangedAfterT && greenTotal !== null && total !== greenTotal) { why.push(`${r.id}: выполнено ${total} тестов, на зелёном ${greenTotal} — тесты не загрузились целиком`); return false; }
        return true;
      });
      let detail;
      if (good) detail = `${good.id} на ${T.short}: exit ${good.code}, ${parseTestOutput(rawOf(good).text, s).summary}`;
      else if (why.length) detail = `на ${T.short} нет годного красного прогона: ${why.join('; ')}`;
      else if (cand.length) detail = `на ${T.short} есть прогоны (${cand.map((r) => r.id).join(', ')}), но ни один не красный на проверках (зелёный, упал на сборке/импорте или вывод изменён)`;
      else detail = `нет прогона «${s.command}» через evidence.mjs на коммите tester ${T.short} с чистым деревом`;
      add(!!good, `Красный гейт [${s.id || s.file}]`, detail);
    }
  }
}

// ---------- 3. зелёный гейт ----------
for (const s of suites) {
  const cand = runsOnF(s.command);
  const good = cand.find((r) => {
    const raw = rawOf(r);
    if (!raw.ok || r.code !== 0) return false;
    const p = parseTestOutput(raw.text, s);
    return p.parsed && p.failed === 0 && p.errors === 0 && p.passed >= (s.min_tests ?? 1);
  });
  add(!!good, `Зелёный гейт [${s.id || s.file}]`,
    good ? `${good.id} на ${F.short}: ${parseTestOutput(rawOf(good).text, s).summary}`
      : cand.length ? `на ${F.short} прогоны ${cand.map((r) => `${r.id} (exit ${r.code})`).join(', ')} — ни одного зелёного с распознанным итогом`
        : `нет прогона «${s.command}» через evidence.mjs на последнем коммите с кодом ${F.short} с чистым деревом`);
}
const required = [...(vcfg.required_commands || []), ...(config.build_command ? [config.build_command] : [])];
for (const cmd of [...new Set(required)]) {
  const good = runsOnF(cmd).find((r) => r.code === 0 && rawOf(r).ok);
  add(!!good, `Обязательная команда «${cmd}»`, good ? `${good.id} на ${F.short}: exit 0` : `нет успешного прогона на ${F.short}`);
}

// ---------- 4. capture ----------
for (const s of suites) {
  const p = path.join(EVIDENCE_DIR, s.file);
  if (!fs.existsSync(p)) { add(false, `Capture [${s.file}]`, 'файл отсутствует — запусти capture_evidence.mjs на коммите с кодом'); continue; }
  const t = readText(p);
  const end = t.indexOf('\n\n');
  const head = end === -1 ? t : t.slice(0, end);
  const body = end === -1 ? '' : t.slice(end + 2);
  const commit = (head.match(/Коммит:\s*([0-9a-f]+)/) || [])[1];
  const exit = Number((head.match(/exit (\d+)/) || [])[1] ?? NaN);
  const runId = (head.match(/(RUN-\d+)/) || [])[1];
  const parsed = parseTestOutput(body, s);
  const run = runId && runs.get(runId);
  const rawOk = run && rawOf(run).ok && norm(rawOf(run).text) === norm(body);
  const ok = onCodeOfF(commit) && exit === 0 && parsed.parsed && parsed.failed === 0 && parsed.errors === 0
    && parsed.passed >= (s.min_tests ?? 1) && rawOk;
  add(ok, `Capture [${s.file}]`, ok ? `${runId} на ${F.short}: ${parsed.summary}`
    : `коммит ${commit ?? '?'} (нужен ${F.short}), exit ${Number.isNaN(exit) ? '?' : exit}, ${parsed.summary}${rawOk ? '' : ', вывод не совпадает с записью RUN'}`);
}

// ---------- 5. мутации ----------
const exempt = new Map();
for (const c of commits) {
  const lines = git(['log', '-1', '--format=%(trailers:key=Mutation-Exempt,valueonly,separator=%x1E)', c.sha]).split('\x1e').map((s) => s.trim()).filter(Boolean);
  for (const l of lines) { const [file, ...why] = l.split(/\s+[—-]\s+/); exempt.set(file.trim(), why.join(' — ') || 'без причины'); }
}
const changedSrc = [...new Set(commits.filter((c) => solo || c.role === 'builder').flatMap((c) => c.files))]
  .filter((f) => globMatch(f, vcfg.mutation_paths) && !globMatch(f, vcfg.mutation_exclude))
  .filter((f) => gitR(['cat-file', '-e', `${F.sha}:${f}`]).status === 0);
for (const f of changedSrc) {
  const onF = muts.filter((m) => m.file === f && m.baseline && onCodeOfF(runs.get(m.baseline)?.head) && clean(runs.get(m.baseline)));
  const killed = onF.filter((m) => m.verdict === 'KILLED');
  const survived = onF.filter((m) => m.verdict === 'SURVIVED');
  if (exempt.has(f)) { warnings.push(`мутации для ${f} не требуются по трейлеру Mutation-Exempt: ${exempt.get(f)} — аудитор проверяет обоснование`); continue; }
  const ok = killed.length > 0 && survived.length === 0;
  add(ok, `Мутации [${f}]`, ok ? `${killed.map((m) => m.id).join(', ')} KILLED на ${F.short}`
    : survived.length ? `${survived.map((m) => m.id).join(', ')} SURVIVED на ${F.short} — тесты не ловят изменение`
      : `нет KILLED на ${F.short}${muts.some((m) => m.file === f) ? ' (есть мутации на других коммитах — код менялся после них)' : ''}`);
}
if (changedSrc.length === 0) warnings.push('изменённых файлов кода для мутаций нет');

// ---------- 6. целостность ----------
const usedRuns = new Set();
for (const c of checks) for (const m of c.detail.matchAll(/RUN-\d+/g)) usedRuns.add(m[0]);
const broken = [...runs.values()].filter((r) => r.rawFile && fs.existsSync(path.join(ROOT, r.rawFile)) && !rawOf(r).ok).map((r) => r.id);
add(broken.length === 0, 'Целостность runs/*.log', broken.length ? `вывод изменён после прогона: ${broken.join(', ')}` : `проверено записей: ${runs.size}`);

// ---------- итог ----------
const viaEvidence = process.env.EVIDENCE_RUN === '1';
const failed = checks.filter((c) => !c.ok);
const res = { done: failed.length === 0, viaEvidence, base, head: git(['rev-parse', '--short', headRef]), codeCommit: F.short, solo, checks, warnings };
if (argv.includes('--json')) console.log(JSON.stringify(res, null, 2));
else {
  console.log(`Задача ${base.slice(0, 7)}..${res.head} · последний коммит с кодом ${F.short}${solo ? ' · РОЛИ НЕ РАЗДЕЛЕНЫ' : ''}`);
  for (const c of checks) console.log(`${c.ok ? '✔' : '✘'} ${c.title}: ${c.detail}`);
  for (const w of warnings) console.log(`~ ${w}`);
  if (!viaEvidence) console.log('! запуск вне evidence.mjs — результат не засчитывается');
  console.log(res.done ? (viaEvidence ? 'TASK DONE' : 'TASK DONE (не засчитано: запуск вне evidence.mjs)') : `TASK NOT DONE (${failed.length})`);
}
process.exit(!res.done ? 1 : viaEvidence ? 0 : 3);
