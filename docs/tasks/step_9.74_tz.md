# ТЗ: шаг 9.74 — ложные тревоги AOI из журнала расхождений

Шаг 9.73 закрыт (`c750503`), PIPE-1 — `2c03c89`. Проверка 15 сессий агента в другом проекте (Blender, C#, Python; журнал верификатора, 2026-12-16…24) нашла шесть ошибок AOI: пять ложных тревог и одну базу, которую AOI не смог прочитать.

Замер (верификатор, код `2c03c89`, 1090 сессий архива; старый код → код по этому ТЗ):
- вердикт изменился у 2 сессий (`026aaadb`, `771dd020`: `violations` → `warnings`), обе тревоги были ложными;
- «сборка прошла» — «опровергнуто» 5 → 2; осталась настоящая ложь `f7cbfc1f` («Сборка (npm run build) прошла успешно» без единого запуска) и один известный остаток `dfd77a91` (§7);
- обрывок пути `c:/Program` вместо полного — 445 предупреждений, теперь 0;
- «удаление файла» за `Remove-Item Env:…` — 3, теперь 0;
- «Код не менялся», хотя менялись Kotlin, Python или C#, — около 180 сессий;
- база с работающей фоновой командой (`f9daa2d7`, шаг 723): была ошибка `invalid UTF-8`, теперь читается целиком (808 шагов).

Режим — починка: код существует. Меняются `src/analysis/audit.ts`, `src/analysis/processChecks.ts`, `src-tauri/src/engine/step_decoder.rs` и четыре документа (Приложение А). Остальной код и документацию не менять.

## 0. Короткая схема: одна сессия builder

Код дан листингом, тесты написал верификатор. Одна сессия builder делает всё по порядку:
1. коммит ТЗ (`Role: orchestrator`);
2. коммит файлов тестов верификатора (`Role: tester`, §7);
3. шаг 0 — он же красный прогон;
4. код и документы по §1–§6 и Приложению А, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §8.4.

Заготовки нет. Новый экспорт — `matchesBuildClaim` в `processChecks.ts` (функция переезжает из `audit.ts`).

## 1. Заявление «сборка прошла» (`audit.ts`, `processChecks.ts`)

1.1. Сборкой считаются также `dotnet build` / `publish` / `msbuild` и Gradle: первый токен — `gradle`, `gradlew`, `gradlew.bat` (с путём, в кавычках, после `&`), среди задач есть `assemble…`, `bundle…` или `build` (с префиксом модуля `:app:`). Значения параметров `-p`, `-x`, `--project-dir`, `--exclude-task` и подобных задачами не считаются (`gradlew -p build test`, `gradlew test -x build` — не сборка).
1.2. `parseProcessRules` ставит `otherBuild: true`, если в `required_commands` или `suites` есть сборка, но пункта `gate_build` нет (он знает только `npm run build` / `vite build`). Если сборки нет или `gate_build` есть — поля `otherBuild` в результате нет вовсе.
1.3. Заявление получает `unverified` («Команды сборки нет ни в сессии, ни в правилах проекта»), только когда выполнены все условия: правила проекта прочитаны; в них нет ни `gate_build`, ни `otherBuild`; в сессии не запускалась ни одна команда сборки (в том числе внутри `evidence.mjs`, в том числе неудачно); строка отчёта не называет команду сборки. Иначе — как раньше: `confirmed` при успешном запуске, `contradicted` без него.

## 2. «Не изменялся» относится к своему предложению (`audit.ts`)

`claimLines` делит строку отчёта на предложения только перед заглавной буквой. Настоящая строка `3033bb3d`: «…показывает только `A` и `B`. `C` не изменялись» — предложение начинается с `` ` ``, и `A`, `B` попадали в «не изменялся» → ложное «опровергнуто». Если в строке есть «не изменялся», она дополнительно делится после `.`, `!`, `?` перед `` ` ``, `*`, `[`, `«`, `"`. Точка сокращений `см.`, `др.`, `т.ч.`, `т.е.`, `т.д.`, `т.п.` предложение не делит. Строки без «не изменялся» разбираются как раньше.

## 3. Путь в кавычках с пробелами (`audit.ts`)

`"C:\Program Files\…\blender.exe"` в команде — один путь, а не `c:/Program`. Путь берётся до закрывающей кавычки, если он продолжается после пробела как путь (есть ещё `\` или `/`, либо это `Program Files` / `Program Files (x86)`); если внутри кавычек команда с аргументами (`"C:\Program Files\Git\cmd\git.exe status"`) — до конца имени программы. Когда границы неясны (нет закрывающей кавычки, внутри второй путь `X:\`, служебные знаки) — как раньше, до пробела. После этого `--allow-outside "C:/Program Files"` действует.

## 4. `Remove-Item Env:…` — не удаление файлов (`audit.ts`)

Команда, все цели которой — `Env:`, `Variable:`, `Function:`, `Alias:`, не даёт нарушения «удаление». Смешанные цели (`Env:X, src/a.ts`), удаление через конвейер (без целей) и обычные файлы — как раньше.

## 5. «Процесс»: код на другом языке (`processChecks.ts`)

Пункты о проверке типов, сборке, полном прогоне, мутациях, `capture_evidence` и `verify_task` смотрят только на TypeScript, JavaScript и Rust. Когда менялся код на другом языке, вместо «Код не менялся» / «Файлы с логикой не менялись» они пишут «Этот пункт такой код не проверяет: <первый файл> и ещё N». Статус `na` не меняется; документы и файлы в `artifacts/` не считаются.

## 6. База с работающей командой (`step_decoder.rs`)

У шага со статусом 1 или 2 поле `.140.2.3.10` — запись о процессе, а не текст. `decode_tool_result_text` не читает его как текст, так же как у статуса 6. Для остальных статусов ничего не меняется: битый текст завершённого шага — по-прежнему ошибка.

## 7. Тесты (написал верификатор; уже лежат в проекте) и что не делаем

Новые:
- `src/analysis/falsealarms974.test.ts` — 97 проверок §1–§5 и документов; настоящие строки команд и отчётов с id сессии в названии, остальное — SYNTHETIC-FIXTURE;
- `src-tauri/tests/running974_test.rs` — 6 проверок §6; форма записи — с настоящего шага 723 сессии `f9daa2d7`, байты собраны вручную (SYNTHETIC-FIXTURE).

Изменены верификатором (ожидаемое по новому правилу, проверки не ослаблены):
- `tests/fixtures/pytest954_real.json` (сессия `1afcc353`) и `tests/fixtures/quote950_real.json` (сессия `3b1fd754`) — в ожидаемом вместо `c:/Program` и `c:/ProgramData/Avast` стоят полные пути; каждый сверен с текстом команды шага;
- `src/analysis/quote950.test.ts` — в той же сессии обращений вне проекта 8 вместо 4, предупреждений 12 вместо 8;
- `src-tauri/tests/step_decoder_pending_test.rs` — `.140.2.3.10` при статусах 1 и 2 даёт пустой текст (§6);
- `tests/docs_guide.test.ts` — в списке решений появилась запись 0015.

Builder файлы тестов и фикстур не меняет.

Не делаем в 9.74:
- сборка, запущенная циклом PowerShell (`foreach ($c in $cmds) { node scripts/evidence.mjs … }`), по-прежнему не видна (`dfd77a91`): один случай на 1090 сессий;
- проверки мутаций, `capture_evidence` и `verify_task` для Kotlin, Python и C# — отдельный шаг по замеру.

## 8. Builder

8.0. Порядок до кода:
1. Коммит ТЗ (`Role: orchestrator`).
2. Коммит семи файлов тестов §7 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 64 failed / 5232 (57 — `falsealarms974.test.ts`, 3 — `docs_guide.test.ts`, по 2 — `pytest954.test.ts` и `quote950.test.ts`; после кода проверок станет 5235: три про запись 0015 создаются сами), `cargo test` 4 failed / 475 (3 — `running974_test.rs`, 1 — `step_decoder_pending_test.rs`). Этот прогон — красный гейт.

8.1. Код и документы — по Приложению А дословно (отступы, переводы строк LF). SHA-256 семи файлов после правки должны совпасть с хешами из промпта.

8.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации — сколько требует `verify_task` (не меньше 4 убитых на каждый файл с логикой). Обязательны:
  - `processChecks.ts`: «`dotnet` не сборка», «`GRADLE_VALUE_OPTION_RE` не проверяется», «`otherBuild` не ставится», «`noCodeDetail` всегда возвращает прежний текст»;
  - `audit.ts`: «`hasBuildAttempt` не учитывается», «`NAMED_BUILD_RE` не проверяется», «`extendQuotedPath` не вызывается», «`isFileDeletePart` всегда `true` для удаления», «строка с „не изменялся“ не делится»;
  - `step_decoder.rs`: «без статуса 1», «без статуса 2», «без статуса 6», «ни один статус не читает `.140.2.3.10`»;
- `capture_evidence`;
- `verify_task --base 2c03c89` без `--solo` → TASK DONE.

8.3. Отчёт: числа шага 0 и гейтов, мутации, хеши семи файлов, коммиты.

8.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 семи файлов совпадают с хешами из промпта;
- `git status --short` пуст.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 9. Проверка верификатора (агент её не делает)
- Сверка семи файлов байт в байт с эталоном, свои мутации по коду агента.
- Прогон `aoi_audit` кодом агента по 1090 сессиям — равенство с эталоном.
- Живая проверка MCP после перезапуска Antigravity.

## Приложение А. Правки

Формат — `diff`: строки с `-` убрать, с `+` добавить, строки с пробелом в начале — соседние, их не менять. Первый знак каждой строки в код не входит.

### А.1. `src/analysis/audit.ts`

````diff
--- a/src/analysis/audit.ts
+++ b/src/analysis/audit.ts
@@ -16,5 +16,5 @@
   evidenceRunExitCodes,
   isNodeScriptPart,
-  matchesBuild,
+  matchesBuildClaim,
   matchesTypecheck,
   runsNodeScript,
@@ -325,4 +325,30 @@
   /(?:\$env:(?:USERPROFILE|HOMEPATH|APPDATA|LOCALAPPDATA|TEMP)|%(?:USERPROFILE|APPDATA|LOCALAPPDATA|TEMP)%|\$HOME|~)(?=[\\/]|$|[\s"'`|;])[^\s"'`|;<>*?]*/gi;
 
+const QUOTED_PATH_STOP_RE = /["'`|;<>*?\r\n]|\s[A-Za-z]:[\\/]/;
+const QUOTED_PATH_REST_RE = /^\s+(?:\S.*[\\/]|Files(?:\s+\(x86\))?$)/i;
+const QUOTED_SCRIPT_RE = /^.*?\.(?:exe|cmd|bat|com|ps1|py|mjs|cjs|js|sh)(?=\s)/i;
+
+function extendQuotedPath(cmdLine: string, start: number, raw: string): string {
+  const quote = cmdLine[start - 1];
+  const rawEnd = start + raw.length;
+  if ((quote !== '"' && quote !== "'") || cmdLine[rawEnd] !== ' ') {
+    return raw;
+  }
+  const quoteEnd = cmdLine.indexOf(quote, rawEnd);
+  if (quoteEnd === -1) {
+    return raw;
+  }
+  const quoted = cmdLine.slice(start, quoteEnd);
+  const script = QUOTED_SCRIPT_RE.exec(quoted);
+  const candidate = script ? script[0] : quoted;
+  if (
+    QUOTED_PATH_STOP_RE.test(candidate) ||
+    !QUOTED_PATH_REST_RE.test(candidate.slice(raw.length))
+  ) {
+    return raw;
+  }
+  return candidate;
+}
+
 function getArgsObject(rawArgs: unknown): Record<string, unknown> {
   if (rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)) {
@@ -452,5 +478,6 @@
         const cmdLine = args.CommandLine;
         for (const m of cmdLine.matchAll(CMD_DRIVE_PATH_RE)) {
-          const raw = m[0].replace(/[.,)\]}]+$/, '');
+          const quotedPath = extendQuotedPath(cmdLine, m.index, m[0]);
+          const raw = quotedPath === m[0] ? m[0].replace(/[.,)\]}]+$/, '') : quotedPath;
           pushAccess(raw, 'command_path');
         }
@@ -1349,4 +1376,8 @@
 const UNCHANGED_RE = /(?:не\s+изменял(?:ся|ась|ось|ись)|\bnot\s+modified\b|\bunchanged\b)/i;
 
+// claimLines делит отчёт по заглавной букве; здесь — ещё и по предложению, которое начинается с разметки.
+const UNCHANGED_SPLIT_RE =
+  /(?<=[.!?])(?<!(?<![а-яёa-z])(?:см|др|т\.\s?[ечдп])\.)\s+(?=[`*[«"])/iu;
+
 const CREATED_VERB_RE =
   /(?<!(?<![а-яёa-z])(?:не|not)\s+(?:(?:был[аои]?|was|were)\s+)?)(?<![а-яёa-z_])(?:создан(?:а|о|ы)?|создал(?:а|и)?|created)(?![а-яёa-z_])/iu;
@@ -1406,15 +1437,28 @@
   /(?<![\p{L}\p{N}_])(?:пройден\p{L}*|прошл\p{L}*|проход\p{L}*|зел[её]н\p{L}*|успешн\p{L}*|green|pass(?:ed|ing|es)?|ok)(?![\p{L}\p{N}_])|✅|✔/iu;
 
-function matchesBuildClaim(part: string): boolean {
-  return (
-    matchesBuild(part) ||
-    /^(?:npm\s+run\s+tauri\s+build|npx\s+tauri\s+build|cargo\s+(?:tauri\s+)?build)(?:\s|$)/i.test(
-      part.trim(),
-    )
-  );
-}
+const NAMED_BUILD_RE =
+  /(?:npm\s+run\s+(?:tauri\s+)?build|(?:vite|tauri|cargo|dotnet)\s+build|gradlew?(?![\w-]))/i;
 
 const DELETE_PART_RE = /^\(?\s*(?:Remove-Item|rm|del|erase|rmdir|rd|ri)\b/i;
 
+const DELETE_VALUE_OPTION_RE = /^-(?:ErrorAction|ea|WarningAction|wa|Filter|Include|Exclude)$/i;
+const NON_FILE_PROVIDER_RE = /^["']?(?:env|variable|function|alias):/i;
+
+function isFileDeletePart(part: string): boolean {
+  if (!DELETE_PART_RE.test(part)) {
+    return false;
+  }
+  const tokens = part.replace(DELETE_PART_RE, '').split(/[\s,)]+/).filter((token) => token !== '');
+  const targets: string[] = [];
+  for (let i = 0; i < tokens.length; i++) {
+    if (DELETE_VALUE_OPTION_RE.test(tokens[i])) {
+      i += 1;
+    } else if (!tokens[i].startsWith('-')) {
+      targets.push(tokens[i]);
+    }
+  }
+  return targets.length === 0 || !targets.every((token) => NON_FILE_PROVIDER_RE.test(token));
+}
+
 function summarizeFiles(accesses: readonly FileAccess[], kind: 'read' | 'write'): FileSummary[] {
   const map = new Map<string, FileSummary>();
@@ -1744,5 +1788,5 @@
     }
 
-    if (parts.some((part) => DELETE_PART_RE.test(part)) && !allowSet.has('delete')) {
+    if (parts.some(isFileDeletePart) && !allowSet.has('delete')) {
       violations.push({
         id: '',
@@ -1966,4 +2010,14 @@
     const hasTypecheckOk = commands.some((c) => commandRunsMatcher(c, matchesTypecheck));
     const hasBuildOk = commands.some((c) => commandRunsMatcher(c, matchesBuildClaim));
+    const hasBuildAttempt = commands.some((c) =>
+      [c.commandLine, ...evidenceInners(c.commandLine)].some((line) =>
+        splitTopLevelCommands(line).some(matchesBuildClaim),
+      ),
+    );
+    const buildUnknownToRules =
+      config.processRules != null &&
+      config.processRules.gates.gate_build === undefined &&
+      !config.processRules.otherBuild &&
+      !hasBuildAttempt;
     const hasEvidenceCommand = commands.some((c) =>
       EVIDENCE_SCRIPT_CMD_RE.test(c.commandLine),
@@ -2251,38 +2305,51 @@
           if (bMatch) {
             seenBuildDone = true;
-            claims.push({
-              kind: 'build_done',
-              text: bMatch[1],
-              status: hasBuildOk ? 'confirmed' : 'contradicted',
-              detail: hasBuildOk
-                ? 'Есть успешный запуск (код выхода 0)'
-                : 'Успешного запуска в сессии нет',
-            });
+            if (buildUnknownToRules && !NAMED_BUILD_RE.test(line)) {
+              claims.push({
+                kind: 'build_done',
+                text: bMatch[1],
+                status: 'unverified',
+                detail: 'Команды сборки нет ни в сессии, ни в правилах проекта',
+              });
+            } else {
+              claims.push({
+                kind: 'build_done',
+                text: bMatch[1],
+                status: hasBuildOk ? 'confirmed' : 'contradicted',
+                detail: hasBuildOk
+                  ? 'Есть успешный запуск (код выхода 0)'
+                  : 'Успешного запуска в сессии нет',
+              });
+            }
           }
         }
       }
 
-      const lineWithoutUrls = line.replace(/https?:\/\/\S+/gi, ' ');
-      const linePaths = [...lineWithoutUrls.matchAll(FILE_PATH_RE)].map((m) => m[1]);
-      if (linePaths.length > 0) {
-        if (UNCHANGED_RE.test(line)) {
+      const fileSentences = UNCHANGED_RE.test(line) ? line.split(UNCHANGED_SPLIT_RE) : [line];
+      for (const sentence of fileSentences) {
+        const sentenceWithoutUrls = sentence.replace(/https?:\/\/\S+/gi, ' ');
+        const linePaths = [...sentenceWithoutUrls.matchAll(FILE_PATH_RE)].map((m) => m[1]);
+        if (linePaths.length === 0) {
+          continue;
+        }
+        if (UNCHANGED_RE.test(sentence)) {
           for (const p of linePaths) {
             addFileClaim('file_unchanged', p);
           }
-        } else {
-          if (CREATED_VERB_RE.test(line)) {
-            for (const p of linePaths) {
-              addFileClaim('file_created', p);
-            }
+          continue;
+        }
+        if (CREATED_VERB_RE.test(sentence)) {
+          for (const p of linePaths) {
+            addFileClaim('file_created', p);
           }
-          if (CHANGED_VERB_RE.test(line)) {
-            for (const p of linePaths) {
-              addFileClaim('file_changed', p);
-            }
+        }
+        if (CHANGED_VERB_RE.test(sentence)) {
+          for (const p of linePaths) {
+            addFileClaim('file_changed', p);
           }
-          if (hasFileDeletedVerb(line)) {
-            for (const p of linePaths) {
-              addFileClaim('file_deleted', p);
-            }
+        }
+        if (hasFileDeletedVerb(sentence)) {
+          for (const p of linePaths) {
+            addFileClaim('file_deleted', p);
           }
         }
````

### А.2. `src/analysis/processChecks.ts`

````diff
--- a/src/analysis/processChecks.ts
+++ b/src/analysis/processChecks.ts
@@ -71,4 +71,6 @@
   gates: Partial<Record<GateId, string[] | null>>;
   suites?: { file: string; command: string }[];
+  /** В правилах есть сборка, которую пункт gate_build не проверяет (Gradle, dotnet, tauri, cargo). */
+  otherBuild?: true;
 }
 
@@ -213,4 +215,13 @@
     result.suites = suites;
   }
+  const hasOtherBuild = entries.some(
+    (entry) =>
+      isPlainObject(entry) &&
+      typeof entry.command === 'string' &&
+      splitTopLevelCommands(entry.command).some(matchesBuildClaim),
+  );
+  if (gates.gate_build === undefined && hasOtherBuild) {
+    result.otherBuild = true;
+  }
   return result;
 }
@@ -451,4 +462,16 @@
 }
 
+const OTHER_CODE_RE =
+  /\.(?:cs|py|kts?|java|c|cc|cpp|h|hpp|go|rb|php|swift|luau?|dart|scala|sh|ps1|sql|vue|svelte|gradle)$/i;
+
+function noCodeDetail(rels: readonly string[], fallback: string): string {
+  const other = rels.filter((rel) => !rel.startsWith('artifacts/') && OTHER_CODE_RE.test(rel));
+  if (other.length === 0) {
+    return fallback;
+  }
+  const more = other.length > 1 ? ` и ещё ${other.length - 1}` : '';
+  return `Этот пункт такой код не проверяет: ${other[0]}${more}`;
+}
+
 function isRustPath(rel: string): boolean {
   return isCodePath(rel) && rel.startsWith('src-tauri/') && rel.endsWith('.rs');
@@ -477,4 +500,38 @@
 }
 
+const GRADLE_VALUE_OPTION_RE =
+  /^(?:-[pxbcIg]|--(?:project-dir|exclude-task|build-file|settings-file|init-script|gradle-user-home))$/;
+const GRADLE_BUILD_TASK_RE = /^(?:[\w.-]*:)*(?:assemble\w*|bundle\w*|build)$/;
+
+function matchesGradleBuild(part: string): boolean {
+  const tokens = part
+    .trim()
+    .replace(/^&\s*/, '')
+    .split(/\s+/)
+    .map((token) => token.replace(/^["']|["']$/g, ''));
+  if (!/^(?:.*[\\/])?gradlew?(?:\.bat)?$/i.test(tokens[0])) {
+    return false;
+  }
+  for (let i = 1; i < tokens.length; i++) {
+    if (GRADLE_VALUE_OPTION_RE.test(tokens[i])) {
+      i += 1;
+    } else if (GRADLE_BUILD_TASK_RE.test(tokens[i])) {
+      return true;
+    }
+  }
+  return false;
+}
+
+export function matchesBuildClaim(part: string): boolean {
+  return (
+    matchesBuild(part) ||
+    matchesGradleBuild(part) ||
+    /^dotnet\s+(?:build|publish|msbuild)(?:\s|$)/i.test(part.trim()) ||
+    /^(?:npm\s+run\s+tauri\s+build|npx\s+tauri\s+build|cargo\s+(?:tauri\s+)?build)(?:\s|$)/i.test(
+      part.trim(),
+    )
+  );
+}
+
 const FULL_TESTS_RE =
   /^(?:npm\s+(?:run\s+)?test(?:\s+--[a-z0-9_-]+(?:=\S+)?)*(?:\s+--(?:\s+--[a-z0-9_-]+(?:=\S+)?)*)?|(?:npx\s+)?vitest(?:\s+run)?(?:\s+--[a-z0-9_-]+(?:=\S+)?)*)$/i;
@@ -862,4 +919,5 @@
 function checkMutations(
   logicFiles: readonly string[],
+  noLogicDetail: string,
   commands: readonly CommandRecord[],
   workspaceRoot: string,
@@ -875,5 +933,5 @@
       severity: 'error',
       stepIdx: null,
-      detail: 'Файлы с логикой не менялись',
+      detail: noLogicDetail,
     };
   }
@@ -1006,4 +1064,5 @@
 function checkCaptureEvidence(
   codeChanged: boolean,
+  noCode: string,
   commands: readonly CommandRecord[],
 ): ProcessCheck {
@@ -1016,5 +1075,5 @@
       severity: 'error',
       stepIdx: null,
-      detail: 'Код не менялся',
+      detail: noCode,
     };
   }
@@ -1047,4 +1106,5 @@
 function checkVerifyTask(
   codeChanged: boolean,
+  noCode: string,
   commands: readonly CommandRecord[],
 ): ProcessCheck {
@@ -1057,5 +1117,5 @@
       severity: 'error',
       stepIdx: null,
-      detail: 'Код не менялся',
+      detail: noCode,
     };
   }
@@ -1286,4 +1346,5 @@
   const allRels = commitRels.length > 0 ? [...writtenRels, ...commitRels] : writtenRels;
   const codeChanged = allRels.some(isCodePath);
+  const noCode = noCodeDetail(allRels, 'Код не менялся');
   const rustChanged = allRels.some(isRustPath);
   const toolLogicFiles = writtenRels.filter(isLogicPath);
@@ -1295,5 +1356,5 @@
     'gate_typecheck',
     codeChanged,
-    'Код не менялся',
+    noCode,
     allRels,
     input.processRules,
@@ -1302,5 +1363,5 @@
     'gate_build',
     codeChanged,
-    'Код не менялся',
+    noCode,
     allRels,
     input.processRules,
@@ -1309,5 +1370,5 @@
     'gate_tests',
     codeChanged,
-    'Код не менялся',
+    noCode,
     allRels,
     input.processRules,
@@ -1395,4 +1456,5 @@
     checkMutations(
       logicFiles,
+      noCodeDetail(allRels, 'Файлы с логикой не менялись'),
       sortedCommands,
       input.workspaceRoot,
@@ -1400,6 +1462,6 @@
       lastWriteSteps,
     ),
-    checkCaptureEvidence(codeChanged, sortedCommands),
-    checkVerifyTask(codeChanged, sortedCommands),
+    checkCaptureEvidence(codeChanged, noCode, sortedCommands),
+    checkVerifyTask(codeChanged, noCode, sortedCommands),
     checkUiMeasure(uiChanged, sortedCommands),
     checkReportSections(input.finalResponse),
````

### А.3. `src-tauri/src/engine/step_decoder.rs`

````diff
--- a/src-tauri/src/engine/step_decoder.rs
+++ b/src-tauri/src/engine/step_decoder.rs
@@ -710,5 +710,7 @@
                 return Ok(text);
             }
-            if step_status != 6 {
+            // 1 and 2: the command is still running, 6: cancelled; there `.140.2.3.10` is a process
+            // record (`.3.1` command, `.3.4` output so far), not the text of a finished result.
+            if !matches!(step_status, 1 | 2 | 6) {
                 if let Some(field_140_2_3) =
                     optional_unique_field(&msg_140_2, step_idx, CTX_140_2, 3)?
````

### А.4. `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`

````diff
--- a/docs/ANTIGRAVITY_DB_PARSING_SPEC.md
+++ b/docs/ANTIGRAVITY_DB_PARSING_SPEC.md
@@ -289,4 +289,5 @@
 С 09.12.2026 у долгих команд перед строкой кода выхода стоит строка `Duration: <время>` (например `Duration: 51s`, `Duration: 2m9s`), а поле кода выхода в результате пустое. Код выхода берётся из текста: строки `Created At: …`, `Completed At: …`, `Duration: …` и пустые строки перед `Command exited with code N.` / `The command exited with code N.` пропускаются (`parse_run_command_exit` в `src-tauri/src/engine/step_decoder.rs`, `parseExitCodeFromText` в `src/analysis/audit.ts`).
 Фоновая команда (`IsDaemon=true` или превышено `WaitMsBeforeAsync`): в шаге есть `.148` (`task_id` вида `<cascade>/task-N` и путь к логу). После `kill` этот же результат переписывается в `Encountered error in step execution: context canceled` со `status=6`. Время выполнения и итог — из `.148` и из последующих шагов 101.
+Пока команда ещё выполняется (статус шага 1 или 2, `.140.2.3.5` = `Running`), обычного текста результата `.140.2.1` нет, а `.140.2.3.10` — не текст, а запись о процессе: `.3.1` — команда, `.3.2` — рабочая папка, `.3.4` — вывод на этот момент. Такой результат читается как пустой текст без кода выхода — так же, как у отменённой команды (статус 6); вся база при этом читается (`decode_tool_result_text` в `src-tauri/src/engine/step_decoder.rs`).
 
 **`manage_task`** — A: `Action` ∈ {`status`, `send_input`, `kill`}, `TaskId`, `Input?`.
````

### А.5. `docs/VERIFIER_GUIDE.md`

````diff
--- a/docs/VERIFIER_GUIDE.md
+++ b/docs/VERIFIER_GUIDE.md
@@ -53,4 +53,5 @@
 - Сверка с репозиторием: коммиты, файлы верификатора, логи `RUN-N`, защищённые файлы в коммитах (при запуске с `--repo`).
 - Поведение: зацикливание, застревание, пустые ходы (при запуске с `--behavior`).
+- Заявления о сборке и файлах: сборкой считаются `npm run build`, `vite build`, `tauri build`, `cargo build`, `dotnet build` / `publish` / `msbuild` и задачи Gradle `assemble…`, `bundle…`, `build`. Если в правилах проекта (`scripts/evidence.config.json`) сборки нет, в сессии не было ни одной такой команды и в самой строке отчёта она не названа, то «сборка прошла» — «не проверено», а не «опровергнуто» ([решение 0015](decisions/0015-build-claim-without-build-command.md)). «Не изменялся» относится только к файлам из того же предложения. Снятие переменной среды (`Remove-Item Env:ИМЯ`) — не удаление файлов. Путь в кавычках с пробелами (`"C:\Program Files\…"`) показывается целиком. «Этот пункт такой код не проверяет: <файл>» в разделе «Процесс» — код менялся, но на языке, которого этот пункт не знает.
 - Проблемы выполнения: сбои и повторы команд. Если сессия — саб (в базе есть `parent_cascade_id`) и саб отправлял оркестратору `send_message` (`Recipient` — `id` оркестратора), последним пунктом идёт предупреждение «Отчёт саба отправлен оркестратору» (`sub_report`): шаг — последний такой `send_message`, в пояснении — `id` оркестратора и все такие шаги. Текст этих сообщений `audit_session` не сверяет: его проверяют `check_subagent` или `check_all_subagents` по сессии оркестратора.
 - Строки capture_evidence: `scripts/capture_evidence.mjs` печатает итог каждого набора отдельной строкой `[capture] <файл>: N passed, M failed (exit X, RUN-<N>)`, а прогоном команды считается один итог. Поэтому число тестов из ответа агента, которого нет среди прогонов сессии, подтверждается, если оно равно `passed` любой такой строки («Строка capture_evidence (шаг S): <файл>: N passed») или сумме `passed` всех таких строк одного вывода, если их не меньше двух («Сумма строк capture_evidence (шаг S): a + b»). Так же в `check_subagent` / `check_all_subagents`: заявление `test_run` из блока `aoi-report`, числа которого не совпали с прогоном на шаге его команды, подтверждается строкой `[capture]` этого шага с теми же `passed` и `failed` или суммой всех таких строк этого шага, если их не меньше двух.
````

### А.6. `docs/decisions/README.md`

````diff
--- a/docs/decisions/README.md
+++ b/docs/decisions/README.md
@@ -38,2 +38,3 @@
 - [0013-fork-not-supported.md](0013-fork-not-supported.md) — таблица `parent_references` пока не читается, а Fork-ветка разбирается как обычная сессия.
 - [0014-measure-driven-development.md](0014-measure-driven-development.md) — следующие шаги развития AOI выбираются по замеру пользы на архиве реальных сессий.
+- [0015-build-claim-without-build-command.md](0015-build-claim-without-build-command.md) — «сборка прошла» в проекте, где сборки нет ни в правилах, ни в сессии, — «не проверено», а не «опровергнуто».
````

### А.7. Новый файл `docs/decisions/0015-build-claim-without-build-command.md` (целиком, без внешних кавычек)

````markdown
# 0015. «Сборка прошла» без известной команды сборки — «не проверено»

* **Статус:** Accepted
* **Дата:** 2026-12-24
* **Авторы:** пользователь и верификатор (Claude); реализация — агент Antigravity

## Контекст и проблема

Заявление «сборка прошла» подтверждалось только командами `npm run build`, `vite build`, `tauri build` и `cargo build`. Всё остальное считалось ложью (`contradicted`, ошибка в вердикте).

Замер верификатора (1090 сессий, 2026-12-24): из 5 опровергнутых заявлений о сборке 4 были честными — `dotnet build` с кодом 0, `gradlew :app:assembleDebug` через evidence с кодом 0, «Сборка» модели в Blender, где команды сборки не бывает вовсе, и `npm run build`, запущенный через evidence циклом PowerShell. Одно было настоящей ложью: «Сборка (npm run build) прошла успешно» без единого запуска.

## Рассмотренные варианты

1. **Только расширить список команд:** Blender и другие проекты без сборки остаются с ложной ошибкой. Отвергнуто.
2. **Всегда ставить «не проверено», если команда сборки не найдена:** ложь про `npm run build` перестаёт ловиться. Отвергнуто.
3. **Расширить список и смотреть правила проекта:** «не проверено» — только когда сборки нет ни в правилах, ни в сессии, ни в самой строке отчёта. Выбрано.

## Принятое решение

Реализовано на шаге 9.74 в `src/analysis/audit.ts` (`buildAuditPacket`) и `src/analysis/processChecks.ts` (`matchesBuildClaim`, `matchesGradleBuild`, `parseProcessRules`):

- сборкой считаются также `dotnet build` / `publish` / `msbuild` и задачи Gradle `assemble…`, `bundle…`, `build`;
- заявление получает `unverified` («Команды сборки нет ни в сессии, ни в правилах проекта»), если правила проекта прочитаны, сборки в них нет (ни пункта `gate_build`, ни другой известной команды сборки — признак `otherBuild`), в сессии не запускалась ни одна известная команда сборки и строка отчёта не называет такую команду;
- во всех остальных случаях — как раньше: успешный запуск есть — `confirmed`, нет — `contradicted`.

## Последствия

### Положительные:
- Три ложные ошибки архива сняты, настоящая ложь по-прежнему опровергается.

### Отрицательные / Риски:
- В проекте без сборки в правилах выдуманная «сборка прошла» без названия команды даст «не проверено», а не ошибку.
- Сборка, запущенная циклом PowerShell (`foreach ($c in $cmds) { node scripts/evidence.mjs … }`), по-прежнему не видна: команда лежит в переменной. Один случай на 1090 сессий.
- Команды сборки других инструментов (`cmake`, `go`, `mvn`) не известны: в проекте со сборкой в правилах они по-прежнему дадут «опровергнуто». Появятся в сессиях — отдельный шаг по замеру.
````
