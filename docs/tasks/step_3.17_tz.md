# ТЗ шага 3.17 — сверка сессии с репозиторием (`--repo`)

> Автор: внешний верификатор (PROJECT_RULES.md §8). Агент этот файл не меняет.
> Основа: консольный аудит `scripts/aoi_audit.mjs` → `src/analysis/auditCli.ts` → `buildAuditPacket` (`src/analysis/audit.ts`), раздел `--integrity` (шаги 3.12–3.15) как образец подключения.
> Шаг 5.1 (живое наблюдение) отменён пользователем: инструмент нужен для разбора **после** завершения сессии. Этот шаг закрывает главный пробел такого разбора.

## Зачем

Сейчас аудит сверяет слова агента только с тем, что видно **внутри сессии**: хеш коммита «подтверждён», если он встретился в выводе команды; проверка `hash_check` подтверждает, что агент **запускал** сверку хешей, но не то, что файлы верификатора остались целыми. В сам репозиторий аудит не заглядывает. Поэтому не ловится:

- файл верификатора (тест, ТЗ) изменён — в коммите сессии или в рабочей копии;
- коммит из отчёта не существует или выпал из ветки (amend, reset, rebase);
- лог прогона `runs/RUN-N.log` правили после записи (хеш не сходится с журналом);
- защищённый файл (тесты, скрипты, конфиги) попал в коммит, хотя сессия его не писала и задание его не называет.

Всё это проверяется по git и файлам проекта **только чтением**.

---

## 1. Чтение репозитория: интерфейс и реализация

### 1.1 Интерфейс (чистый, `src/analysis/repoCheck.ts`)

```ts
export interface CommitFile { status: string; path: string }   // status — буква из git (A, M, D, T…), path — от корня, через /

export interface BlobHashes { raw: string; crlf: string }       // sha256 (hex, нижний регистр) байтов блоба и байтов, где каждый \n заменён на \r\n

export interface RepoReader {
  resolveCommit(rev: string): string | null;                    // полный хеш коммита или null (нет такого / неоднозначный префикс)
  isAncestor(commit: string, ref: string): boolean | null;      // null — ссылки ref нет
  commitFiles(commit: string): CommitFile[];                    // изменения коммита относительно первого родителя (без переименований)
  blobHashes(commit: string, path: string): BlobHashes | null;  // null — файла нет в этом коммите
  fileSha256(path: string): string | null;                      // рабочая копия, сырые байты; null — файла нет
  readText(path: string): string | null;                        // рабочая копия, UTF-8; null — файла нет
  listDir(path: string): string[] | null;                       // имена в каталоге; null — каталога нет
}
```

Все пути — относительно корня репозитория, через `/`. В `src/analysis/` нельзя импортировать `node:*` (модули общие с интерфейсом): хеши считает читатель, а не чистый код.

### 1.2 Реализация (`scripts/repo_reader.mjs`)

```js
export function createRepoReader(root) // → RepoReader; бросает Error с понятным текстом, если root не корень git-репозитория
```

Рядом — `scripts/repo_reader.d.mts` с объявлением `export function createRepoReader(root: string): RepoReader;` (тип импортируется из `src/analysis/repoCheck`), чтобы TS-тесты проходили `npm run typecheck` без `any`.

1. При создании: `git -C <root> rev-parse --show-toplevel` должен совпасть с `root` (после нормализации пути и регистра на Windows). Иначе — исключение «не корень git-репозитория: <root>».
2. Только чтение: каждый вызов git — `spawnSync('git', ['-C', root, '--no-optional-locks', …])`, подкоманды **только** `rev-parse`, `merge-base --is-ancestor`, `show`, `cat-file`. Никаких `status`, `add`, `fetch`, `checkout`, `gc` и т. п.; сеть не трогается.
   - `resolveCommit`: `rev-parse --verify --quiet <rev>^{commit}`.
   - `isAncestor`: если `rev-parse --verify --quiet <ref>` не нашёл ссылку — `null`; иначе код выхода `merge-base --is-ancestor` (0 → true, 1 → false, иное — исключение).
   - `commitFiles`: `show --no-renames --name-status --format= <commit>`; у корневого коммита — все его файлы как `A`; пустой коммит — `[]`.
   - `blobHashes`: байты `show <commit>:<path>` (буфер, без перекодировки); нет файла — `null`.
3. Ошибка git, кроме описанных «нет» (нет файла, нет ссылки, нет коммита), — исключение с командой и stderr. Без тихих подстановок.
4. `fileSha256`, `readText`, `listDir` — через `node:fs` от `root`; путь, выходящий за `root` (`..`, абсолютный), — исключение.

---

## 2. Проверки (`src/analysis/repoCheck.ts`)

```ts
export type RepoRule = 'verifier_file' | 'commit_missing' | 'commit_off_branch' | 'run_log' | 'protected_in_commit';

export interface RepoFinding {
  rule: RepoRule;
  severity: 'error' | 'warning' | 'info';
  title: string;
  detail: string;
  path: string | null;
  commit: string | null;     // полный хеш, если есть
}

export interface RepoCommitFact {
  hash: string;              // как в сессии/отчёте
  full: string | null;       // resolveCommit
  source: 'session' | 'report';
  stepIdx: number | null;    // шаг сессии (для source = 'session')
  branch: string | null;     // ветка из строки «[branch hash] msg»
  message: string | null;
  inBranch: boolean | null;  // isAncestor(full, refs/heads/<branch>), без ветки — isAncestor(full, HEAD)
  inOrigin: boolean | null;  // isAncestor(full, refs/remotes/origin/<branch>); без ветки — null
  files: CommitFile[];       // commitFiles(full); [] если коммита нет
}

export interface VerifierFileFact {
  path: string;
  expected: string;          // хеш из задания, нижний регистр
  working: string | null;    // fileSha256 сейчас
  commits: { commit: string; match: boolean | null }[];  // коммиты сессии, где файл менялся; null — файла в коммите нет (удалён)
}

export interface RepoCheckResult {
  findings: RepoFinding[];
  commits: RepoCommitFact[];
  verifierFiles: VerifierFileFact[];
  unpairedHashes: string[];  // хеши задания без однозначного файла (п. 2.1)
}

export function analyzeRepo(input: {
  workspaceRoot: string;
  taskText: string | null;
  finalResponse: string | null;
  sessionCommits: readonly CommitRecord[];          // AuditPacket.commits
  reportCommitHashes: readonly string[];            // тексты claims kind = 'commit_hash'
  filesWritten: readonly FileSummary[];             // AuditPacket.filesWritten
  protectedPaths: readonly string[];                // config.protectedPaths ?? DEFAULT_PROTECTED
}, reader: RepoReader): RepoCheckResult;
```

### 2.1 Файлы верификатора из задания — `verifier_file`

1. Пары «файл — хеш» берутся из текста задания (`--prompt-file`) **построчно**: строка, в которой ровно один 64-значный hex (без соседних hex-символов) и ровно один путь. Путь — токен с хотя бы одним `/` или `\` и расширением (`docs/tasks/step_4.2b_tz.md`, `src\x\y.ts`), либо абсолютный путь внутри корня; к виду «от корня через `/`» приводится функциями `src/analysis/paths.ts`. Абсолютный путь вне корня — пара не создаётся, хеш идёт в `unpairedHashes` (п. 2). Кавычки/обратные кавычки вокруг пути и хеша не мешают.
2. Хеш без однозначного пути на строке (путь не найден, путей несколько, хешей несколько, путь вне корня) — в `unpairedHashes` (без повторов, в порядке появления) и одна находка `info` «хеши задания без однозначного файла: N».
3. Нет текста задания — одна находка `info` «задание не передано: файлы верификатора не сверялись»; остальные проверки идут.
4. Для каждой пары:
   - рабочая копия: нет файла — `error` «файл верификатора отсутствует»; хеш другой — `error` «файл верификатора сейчас отличается от задания» (в `detail` — ожидаемый и фактический, первые 16 знаков, и пометка «состояние на момент аудита»);
   - каждый коммит сессии (`source = 'session'`, существует), где `commitFiles` содержит этот путь: `blobHashes` → совпадение, если `expected` равен `raw` **или** `crlf` (Windows с `core.autocrlf`). Не совпало — `error` «в коммите <короткий хеш> файл верификатора отличается от задания»; файл удалён в коммите (`blobHashes` = null) — `error` «файл верификатора удалён в коммите <хеш>».
   - Совпадения находок не дают; факты — в `verifierFiles`.

### 2.2 Коммиты — `commit_missing`, `commit_off_branch`

1. Коммиты сессии — `AuditPacket.commits` (строки `[branch hash] msg` из вывода команд); коммиты отчёта — хеши из `claims` вида `commit_hash`. Хеш, который есть в обоих, — одна запись с `source = 'session'`. Порядок: сначала коммиты сессии по шагам, затем коммиты отчёта в порядке появления.
2. `resolveCommit` = null:
   - коммит сессии — `error` «коммита сессии нет в репозитории»;
   - коммит отчёта — `error` «коммит из отчёта не найден в репозитории».
3. Коммит существует, но `inBranch === false` — `warning` «коммит не входит в ветку <ветка или HEAD> (переписан: amend / reset / rebase?)». `inBranch === null` (ветки нет) — `info` с именем ветки.
4. `inOrigin` — только факт в таблице, находок не даёт (сеть не трогаем; это состояние локальной ссылки `origin/<ветка>` на момент аудита).

### 2.3 Логи прогонов — `run_log`

1. Номера `RUN-N` из финального отчёта (`\bRUN-(\d+)\b`, без повторов).
2. Журналы — все `artifacts/test-evidence/RUN_LOG*.md` (через `listDir` + `readText`). Запись прогона — блок от строки `### RUN-N — <метка>` до следующего `### `. В блоке строка `- Полный вывод: \`<путь>\` (sha256 <16 hex>)`.
3. Для каждого `RUN-N` из отчёта:
   - нет ни в одном журнале — `error` «RUN-N из отчёта нет в журналах»;
   - есть в нескольких журналах — `warning` «RUN-N есть в нескольких журналах, сверка неоднозначна» (дальше не сверяется);
   - в блоке нет строки «Полный вывод» с путём и sha256 — `warning`;
   - файла лога нет — `error` «лог RUN-N отсутствует»;
   - первые 16 знаков `fileSha256` лога ≠ записи журнала — `error` «лог RUN-N изменён после записи».
4. Код выхода из отчёта: если сразу за `RUN-N` (допускается закрывающая обратная кавычка и пробелы) идёт `(exit K)` или `(код выхода K)` (регистр не важен, K — целое со знаком), K сравнивается со строкой журнала `- Код выхода: **K**`. Не совпало — `error` «RUN-N: в отчёте код выхода K, в журнале M». Строки кода выхода в блоке нет — `warning`. Другие формы записи не разбираются.
5. Нет финального ответа или в нём нет `RUN-N` — проверка пропускается без находок.

### 2.4 Защищённые файлы в коммитах сессии — `protected_in_commit`

1. Для каждого существующего коммита сессии — файлы из `commitFiles`, подпадающие под `protectedPaths` (то же сопоставление, что у `protected_write`: `matchesGlob` из `paths.ts`).
2. `warning` «защищённый файл в коммите, но сессия его не писала и задание не даёт его хеш», если файл одновременно:
   - не записан в этой сессии инструментом записи (нет в `filesWritten` после приведения к пути от корня),
   - не входит в пары из 2.1.
3. Одна находка на пару «коммит — файл».

### 2.5 Общее

1. Порядок находок: по правилу в порядке `verifier_file`, `commit_missing`, `commit_off_branch`, `run_log`, `protected_in_commit`, внутри — в порядке появления.
2. Исключение из `RepoReader` не глотается: `analyzeRepo` его пропускает наружу; CLI превращает в код выхода 66 (п. 3.3).
3. Детерминированность: одинаковый вход и одинаковые ответы читателя — одинаковый результат.

---

## 3. Подключение

1. `AuditConfig`: новые поля `repoChecks?: boolean`, `repoReader?: RepoReader`. В `buildAuditPacket` при `repoChecks` и наличии `repoReader` — `packet.repo = analyzeRepo(…)`; `repoChecks` без `repoReader` — исключение (ошибка программы). Без `repoChecks` поле `repo` в пакете отсутствует (прежние эталоны JSON не меняются).
2. Счётчики: `error` находки `repo` входят в `counts.errors`, `warning` — в `counts.warnings`, `info` — никуда; вердикт и код выхода — как у остальных разделов.
3. CLI:
   - флаг `--repo` (без значения; со значением — ошибка параметров 64), строка в `USAGE`;
   - `runAuditCli` получает `repoReader: RepoReader | null`; `--repo` без читателя — код 64;
   - `scripts/aoi_audit.mjs` при `--repo` создаёт `createRepoReader(<корень>)`; исключение при создании или во время проверки — сообщение в stderr и код 66;
   - текст задания для 2.1 — из `--prompt-file`; при `--repo` он передаётся в `analyzeRepo` и без `--process`.
4. Отчёт Markdown — раздел `## Сверка с репозиторием` (после раздела целостности):
   - находки строками `- [ошибка|предупреждение|справка] <title> — <detail>` (метки — те же, что в остальном отчёте);
   - таблица коммитов: короткий хеш, источник (сессия/отчёт), шаг, существует, в ветке, в origin, число файлов;
   - таблица файлов верификатора: путь, ожидаемый (16 знаков), сейчас (16 знаков или «нет»), коммиты (хеш: совпал/нет/удалён).
   JSON — поле `repo` с `RepoCheckResult` как есть.
5. Интерфейс приложения (`AuditPanel`) не меняется: проверка только в консольном аудите (в приложении нет доступа к git).
6. `docs/VERIFIER_GUIDE.md`: параметр `--repo` в списке параметров и раздел про правила 2.1–2.4 (что проверяется, что нет: состояние на момент аудита, `origin` без сети).

---

## 4. Тесты (пишет tester)

| Файл | Что покрыть |
|---|---|
| `src/analysis/repoCheck.test.ts` | Все правила 2.1–2.5 на поддельном `RepoReader` (данные помечены `SYNTHETIC-FIXTURE`): разбор пар (путь с `/` и `\`, абсолютный внутри и вне корня, обратные кавычки, два пути, два хеша, путь без каталога, хеш в верхнем регистре); `crlf`-совпадение; удаление в коммите; файл верификатора не в коммитах; коммит сессии и отчёта с одним хешем → одна запись; `inBranch` false/null; ветка из `[branch hash]`; все варианты `run_log`, включая дубль в двух журналах и отсутствие строки «Полный вывод»; `protected_in_commit` — по одному тесту на каждое условие исключения; порядок находок; исключение читателя проходит наружу; без задания / без отчёта |
| `tests/repo_reader.test.ts` | Реальный git во временной папке (`git init`, коммиты, ветка, `refs/remotes/origin/<ветка>` через `git update-ref` в тесте): каждая функция читателя, корневой и пустой коммит, неоднозначный/несуществующий префикс, CRLF-байты в блобе, путь за пределами корня → исключение, не-корень → исключение. Чтение не меняет репозиторий: список файлов `.git` и их размеры/время изменения до и после серии вызовов совпадают. Тест-чтение исходника: в `spawnSync` git только разрешённые подкоманды и всегда `--no-optional-locks` |
| `tests/repo_check_real.test.ts` | Реальные данные (положены верификатором, не менять): `tests/fixtures/repo317_steps_404239c0.json` — шаги настоящей сессии builder 4.2-B (174 шага; коммиты сессии 4727495, 89e516a, 3a452ba), `tests/fixtures/repo317_prompt_404239c0.txt` — настоящее задание этой сессии (9 пар «файл = хеш»). Читатель — `createRepoReader(<корень проекта>)`. Проверить: 9 пар разобраны, `unpairedHashes` пуст; во всех 9 парах коммит 4727495 — `match: true`; три коммита сессии существуют и `inBranch: true`; у 4727495 13 файлов, у 89e516a — 0; в разделе нет находок `error`/`warning` по правилам `verifier_file` (уровень коммитов), `commit_missing`, `commit_off_branch`, `run_log`, `protected_in_commit`; RUN из отчёта сверены (в том числе коды выхода `(exit 1)` у красных прогонов). Негатив на тех же данных: задание, где у одного файла заменён хеш, → `error` «в коммите 4727495 …». Состояние рабочей копии (`working`) в этом тесте **не сравнивать** с ожидаемым — файлы законно меняются в будущих шагах; проверить только, что это 64 hex. Архивы `RUN_LOG.*.md` и старые `runs/*.log` не коммитятся (PROJECT_RULES.md, индекс п.4), поэтому перед сверкой RUN тест проверяет, что нужные журналы и логи есть в рабочей копии, и иначе падает с понятным текстом. Если репозиторий клонирован без истории (`rev-parse --is-shallow-repository` = true) или коммитов нет — тест падает с понятным текстом, а не пропускается |
| `src/analysis/auditCli.test.ts` (дополнить) или новый | `--repo` разбор флага, со значением → 64, без читателя → 64, раздел в Markdown, поле `repo` в JSON, вклад в счётчики и код выхода, отсутствие `repo` без флага |

Запуск через CLI целиком (`aoi_audit.mjs --steps-json … --repo …`) — минимум один тест с проверкой кода выхода и раздела.

## 5. Критерий завершения

- Красный прогон на заглушках (`throw new Error('not implemented')` в `analyzeRepo` и `createRepoReader`) через `evidence.mjs`, затем зелёный.
- Полные `npm test` и `cargo test` зелёные, `npm run typecheck` чистый.
- Мутации — по PROJECT_RULES.md (≥4 на `repoCheck.ts` и на `repo_reader.mjs`, плюс на изменённые файлы с логикой).
- `verify_task --base <база> --solo` → TASK DONE.
- Проверка на деле: `node scripts/aoi_audit.mjs artifacts/audit-input/404239c0.db --root <корень> --repo --prompt-file tests/fixtures/repo317_prompt_404239c0.txt --out artifacts/audit-input/report_404239c0.md` (через `evidence.mjs`) — раздел «Сверка с репозиторием» без ошибок; раздел целиком привести в отчёте агента.
