# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-13T17:40:58.319Z, HEAD `2001979`

### RUN-4205 — step 6.1 red
- Время: 2026-11-13T17:41:16.302Z · длительность 144.8s
- HEAD: `de04334` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4205.log` (sha256 1a95c3d0d80c6a79)

```text
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R1: закрытый ключ с BEGIN и END заменяется целиком; ближайший END ограничивает блок 7ms
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R1: закрытый ключ без строки END скрывается до конца текста 1ms
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R2: пароль в URL скрывается, схема, логин и хост остаются 0ms
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R3: Bearer и bearer с токеном 8+ скрывают только токен; 7 символов и без границы слева — не скрываются 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub ghp_) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub gho_) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub ghu_) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub ghs_) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub ghr_) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (GitHub fine-grained) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (OpenAI / Anthropic) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Google API) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (AWS) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Slack xoxa-) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Slack xoxb-) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Slack xoxp-) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Slack xoxr-) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Slack xoxs-) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (JWT) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (Google OAuth) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 положительный пример (npm) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (GitHub длина - 1 (29)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (GitHub без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (GitHub fine-grained длина - 1 (19)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (GitHub fine-grained без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (OpenAI sk- длина - 1 (19)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (OpenAI sk- без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (OpenAI sk- без цифры) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Google API длина - 1 (34)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Google API без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (AWS длина - 1 (15)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (AWS без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Slack длина - 1 (9)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Slack без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (JWT часть 1 длина - 1 (7)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (JWT часть 2 длина - 1 (7)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (JWT часть 3 длина - 1 (7)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (JWT без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Google OAuth длина - 1 (19)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (Google OAuth без границы слева) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (npm длина - 1 (35)) 0ms
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (npm без границы слева) 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > R5: три вида значения (двойные кавычки, одинарные, без кавычек с цифрой) 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > R5: прочие суффиксы имён и составное имя с точкой/дефисом 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > R5: значение из 7 символов не скрывается ни в одном виде 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > R5: значение без кавычек и без цифры не скрывается; max_tokens / TOKEN_LIMIT / tokens не срабатывают 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: нет ложного совпадения для «const name = eqIdx === -1 ? token : token.slice(0, eqIdx);» 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: нет ложного совпадения для «const token = candidateTokens[0];» 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: нет ложного совпадения для «max_tokens: 123456789» 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: нет ложного совпадения для «password: string;» 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: нет ложного совпадения для «task-1234567890abcdefghijk» 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5 1ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: один секрет под двумя правилами считается 1 раз (count: 1) 0ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: два разных секрета в одной строке дают count: 2 1ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: текст без секретов возвращается без изменений с count: 0 0ms
   × secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 1ms
   × auditToJson > J1: схема, порядок ключей и отступ в 2 пробела 14ms
   × auditToMarkdown > M1: полный образец 7ms
   × auditToMarkdown > M4: порядок разделов 13ms
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны 17ms
--- tail ---
+       "stepIdx": 1,
+       "callId": "c1",
+       "commandLine": "echo ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1",
+       "cwd": "f:\\AI\\Antigravity",
+       "exitCode": 0,
+       "status": 3,
+       "output": "Command exited with code 0.\n\nok",
+       "outputTruncated": false
+     }
+   ],
+   "testRuns": [],
+   "commits": []
+ }
 ❯ src/components/audit/AuditPanel.mask.test.tsx:73:28
     71|     expect(writeText).toHaveBeenCalledTimes(1);
     72|     const copiedJson = writeText.mock.calls[0][0] as string;
     73|     expect(copiedJson).not.toContain(SECRET_GH);
       |                            ^
     74|     expect(copiedJson).toContain('"secretsMasked": 1');
     75|     const parsed = JSON.parse(copiedJson) as {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/71]⎯
 Test Files  5 failed | 118 passed (123)
      Tests  71 failed | 2342 passed (2413)
   Start at  18:41:17
   Duration  143.74s (transform 6.48s, setup 0ms, collect 25.63s, tests 395.72s, environment 70.48s, prepare 21.98s)
```

### RUN-4206 — step 6.1 targeted tests
- Время: 2026-11-13T17:45:56.193Z · длительность 4.0s
- HEAD: `de04334` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts src/analysis/auditExportMask.test.ts tests/secret_mask_cli.test.ts src/components/audit/AuditPanel.mask.test.tsx src/analysis/auditExport.test.ts tests/verifier_guide.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4206.log` (sha256 ff3e0399be8f26a5)

```text
 Test Files  6 passed (6)
      Tests  114 passed (114)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts src/analysis/auditExportMask.test.ts tests/secret_mask_cli.test.ts src/components/audit/AuditPanel.mask.test.tsx src/analysis/auditExport.test.ts tests/verifier_guide.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ tests/verifier_guide.test.ts (6 tests) 10ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 50ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 93ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 909ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  880ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 206ms
 Test Files  6 passed (6)
      Tests  114 passed (114)
   Start at  18:45:57
   Duration  2.74s (transform 770ms, setup 0ms, collect 2.26s, tests 1.28s, environment 1.40s, prepare 1.30s)
```

### RUN-4207 — step 6.1 pre-commit typecheck
- Время: 2026-11-13T17:46:20.337Z · длительность 5.1s
- HEAD: `de04334` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4207.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4208 — step 6.1 pre-commit build
- Время: 2026-11-13T17:46:25.665Z · длительность 7.1s
- HEAD: `de04334` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4208.log` (sha256 3481aba9ba6ba4ee)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-NRw--S0s.js   414.19 kB │ gzip: 129.85 kB
✓ built in 1.47s
```

### RUN-4209 — step 6.1 typecheck
- Время: 2026-11-13T17:46:53.411Z · длительность 5.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4209.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4210 — step 6.1 build
- Время: 2026-11-13T17:46:58.654Z · длительность 7.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4210.log` (sha256 ac27feb5afd8a95f)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-NRw--S0s.js   414.19 kB │ gzip: 129.85 kB
✓ built in 1.40s
```

### RUN-4211 — step 6.1 green
- Время: 2026-11-13T17:47:05.926Z · длительность 147.9s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4211.log` (sha256 0f6d3511477d9249)

```text
 Test Files  123 passed (123)
      Tests  2413 passed (2413)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6668ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1003ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7425ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7329ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9983ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  5211ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  5355ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1720ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1423ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5692ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5953ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5992ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  930ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1108ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1053ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1112ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1057ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1024ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  814ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  962ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  478ms
 Test Files  123 passed (123)
      Tests  2413 passed (2413)
   Start at  18:47:07
   Duration  146.63s (transform 5.91s, setup 0ms, collect 23.20s, tests 405.61s, environment 64.97s, prepare 20.24s)
```

### MUT-001 — mut secretMask R1 (начат)
### RUN-4212 — MUT-001 baseline
- Время: 2026-11-13T17:49:54.534Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4212.log` (sha256 864becdfd7c8c612)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 10ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:49:55
   Duration  552ms (transform 55ms, setup 0ms, collect 62ms, tests 10ms, environment 0ms, prepare 178ms)
```

### RUN-4213 — MUT-001 mutant
- Время: 2026-11-13T17:49:56.380Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4213.log` (sha256 6481cb1bb8b5ec8a)

```text
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R1: закрытый ключ с BEGIN и END заменяется целиком; ближайший END ограничивает блок 9ms
   × secretMask: SECRET_MARK и базовые правила R1–R3 > R1: закрытый ключ без строки END скрывается до конца текста 1ms
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5 1ms
AssertionError: expected { …(2) } to deeply equal { text: 'до\n[скрыто]\nпосле', …(1) }
AssertionError: expected { …(2) } to deeply equal { text: 'ключ:\n[скрыто]', count: 1 }
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 54 passed (57)
--- tail ---
     43|   it('R1: закрытый ключ без строки END скрывается до конца текста', ()…
     44|     const noEnd = `ключ:\n-----BEGIN EC PRIVATE KEY-----\n${'XYZ1'.rep…
     45|     expect(maskSecrets(noEnd)).toEqual({ text: `ключ:\n${MARK}`, count…
       |                                ^
     46|   });
     47| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/secretMask.test.ts > secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ src/analysis/secretMask.test.ts:218:27
    216|     for (const s of samples) {
    217|       const first = maskSecrets(s);
    218|       expect(first.count).toBe(1);
       |                           ^
    219|       const second = maskSecrets(first.text);
    220|       expect(second).toEqual({ text: first.text, count: 0 });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 54 passed (57)
   Start at  18:49:57
   Duration  545ms (transform 56ms, setup 0ms, collect 62ms, tests 19ms, environment 0ms, prepare 172ms)
```

### RUN-4214 — MUT-001 restored
- Время: 2026-11-13T17:49:58.204Z · длительность 1.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4214.log` (sha256 f85fc507dd2840ad)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 12ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:49:59
   Duration  546ms (transform 51ms, setup 0ms, collect 59ms, tests 12ms, environment 0ms, prepare 127ms)
```

### MUT-001 — итог: mut secretMask R1
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `BEGIN [A-Z ]*PRIVATE` → `BEGIN PRIVATE`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4212 (exit 0) · mutant RUN-4213 (exit 1) · restored RUN-4214 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 57 failed)**

### MUT-002 — mut secretMask R2 (начат)
### RUN-4215 — MUT-002 baseline
- Время: 2026-11-13T17:50:00.446Z · длительность 1.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4215.log` (sha256 354ae995ffd09d23)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 11ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:01
   Duration  562ms (transform 57ms, setup 0ms, collect 67ms, tests 11ms, environment 0ms, prepare 126ms)
```

### RUN-4216 — MUT-002 mutant
- Время: 2026-11-13T17:50:02.323Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4216.log` (sha256 df02a943834c8e8c)

```text
   × secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5 9ms
AssertionError: expected { …(2) } to deeply equal { …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
--- tail ---
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: два разных секрета в одной строке дают count: 2 0ms
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: текст без секретов возвращается без изменений с count: 0 0ms
   ✓ secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/secretMask.test.ts > secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5
AssertionError: expected { …(2) } to deeply equal { …(2) }
- Expected
+ Received
  {
-   "count": 0,
+   "count": 1,
    "text": "https://bob:[скрыто]@host",
  }
 ❯ src/analysis/secretMask.test.ts:220:22
    218|       expect(first.count).toBe(1);
    219|       const second = maskSecrets(first.text);
    220|       expect(second).toEqual({ text: first.text, count: 0 });
       |                      ^
    221|     }
    222|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
   Start at  18:50:03
   Duration  539ms (transform 57ms, setup 0ms, collect 64ms, tests 20ms, environment 0ms, prepare 149ms)
```

### RUN-4217 — MUT-002 restored
- Время: 2026-11-13T17:50:04.098Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4217.log` (sha256 db87c63cb1cbb4d4)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 10ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:05
   Duration  603ms (transform 93ms, setup 0ms, collect 100ms, tests 10ms, environment 0ms, prepare 169ms)
```

### MUT-002 — итог: mut secretMask R2
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `if (pass === SECRET_MARK)` → `if (pass === '')`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4215 (exit 0) · mutant RUN-4216 (exit 1) · restored RUN-4217 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 57 failed)**

### MUT-003 — mut secretMask R4 (начат)
### RUN-4218 — MUT-003 baseline
- Время: 2026-11-13T17:50:06.176Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4218.log` (sha256 1a5922c07ed2fce4)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 10ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:07
   Duration  469ms (transform 49ms, setup 0ms, collect 57ms, tests 10ms, environment 0ms, prepare 149ms)
```

### RUN-4219 — MUT-003 mutant
- Время: 2026-11-13T17:50:08.018Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4219.log` (sha256 b89041bb1ffd612e)

```text
   × secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (OpenAI sk- без цифры) 8ms
AssertionError: expected { text: '[скрыто]', count: 1 } to deeply equal { …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
--- tail ---
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: текст без секретов возвращается без изменений с count: 0 0ms
   ✓ secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/secretMask.test.ts > secretMask: R4 — все форматы таблицы и граничные отрицательные случаи > R4 граница НЕ срабатывает (OpenAI sk- без цифры)
AssertionError: expected { text: '[скрыто]', count: 1 } to deeply equal { …(2) }
- Expected
+ Received
  {
-   "count": 0,
-   "text": "sk-abcd_efgh-ijklm_nopq",
+   "count": 1,
+   "text": "[скрыто]",
  }
 ❯ src/analysis/secretMask.test.ts:129:32
    127|     ['npm без границы слева', `_${NPM_TOK}`],
    128|   ])('R4 граница НЕ срабатывает (%s)', (_name, input) => {
    129|     expect(maskSecrets(input)).toEqual({ text: input, count: 0 });
       |                                ^
    130|   });
    131| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
   Start at  18:50:09
   Duration  511ms (transform 53ms, setup 0ms, collect 62ms, tests 18ms, environment 0ms, prepare 122ms)
```

### RUN-4220 — MUT-003 restored
- Время: 2026-11-13T17:50:09.812Z · длительность 1.6s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4220.log` (sha256 1b04be4954475e50)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 12ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:10
   Duration  513ms (transform 55ms, setup 0ms, collect 64ms, tests 12ms, environment 0ms, prepare 168ms)
```

### MUT-003 — итог: mut secretMask R4
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `sk-(?=[A-Za-z0-9_-]*[0-9])[A-Za-z0-9_-]{20,}` → `sk-[A-Za-z0-9_-]{20,}`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4218 (exit 0) · mutant RUN-4219 (exit 1) · restored RUN-4220 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 57 failed)**

### MUT-004 — mut secretMask R5 (начат)
### RUN-4221 — MUT-004 baseline
- Время: 2026-11-13T17:50:11.739Z · длительность 1.6s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4221.log` (sha256 40ac9e4be68699d5)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 9ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:12
   Duration  487ms (transform 50ms, setup 0ms, collect 60ms, tests 9ms, environment 0ms, prepare 124ms)
```

### RUN-4222 — MUT-004 mutant
- Время: 2026-11-13T17:50:13.455Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4222.log` (sha256 3ef82fd06fc72c91)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 9ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:14
   Duration  512ms (transform 58ms, setup 0ms, collect 63ms, tests 9ms, environment 0ms, prepare 172ms)
```

### RUN-4223 — MUT-004 restored
- Время: 2026-11-13T17:50:15.223Z · длительность 1.6s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4223.log` (sha256 517039e067c233aa)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 10ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:16
   Duration  475ms (transform 52ms, setup 0ms, collect 60ms, tests 10ms, environment 0ms, prepare 137ms)
```

### MUT-004 — итог: mut secretMask R5
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `(?![A-Za-z0-9_])` → `(?![A-Za-z0-9])`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4221 (exit 0) · mutant RUN-4222 (exit 0) · restored RUN-4223 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

### MUT-005 — mut secretMask maskDeep (начат)
### RUN-4224 — MUT-005 baseline
- Время: 2026-11-13T17:50:17.202Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4224.log` (sha256 42ff97a19ae56d4c)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 11ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:18
   Duration  517ms (transform 79ms, setup 0ms, collect 90ms, tests 11ms, environment 0ms, prepare 167ms)
```

### RUN-4225 — MUT-005 mutant
- Время: 2026-11-13T17:50:18.961Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4225.log` (sha256 17ac8bbf2ad7e253)

```text
   × secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 10ms
AssertionError: expected +0 to be 3 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
--- tail ---
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5 1ms
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: один секрет под двумя правилами считается 1 раз (count: 1) 0ms
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: два разных секрета в одной строке дают count: 2 0ms
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: текст без секретов возвращается без изменений с count: 0 0ms
   × secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 10ms
     → expected +0 to be 3 // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/secretMask.test.ts > secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа
AssertionError: expected +0 to be 3 // Object.is equality
- Expected
+ Received
- 3
+ 0
 ❯ src/analysis/secretMask.test.ts:277:23
    275|     const res = maskDeep(input);
    276| 
    277|     expect(res.count).toBe(3);
       |                       ^
    278|     expect(res.value).not.toBe(input);
    279|     expect(res.value.nested).not.toBe(input.nested);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
   Start at  18:50:19
   Duration  541ms (transform 65ms, setup 0ms, collect 73ms, tests 23ms, environment 0ms, prepare 144ms)
```

### RUN-4226 — MUT-005 restored
- Время: 2026-11-13T17:50:20.782Z · длительность 1.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4226.log` (sha256 c497b3b8d8734dab)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 12ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:50:21
   Duration  566ms (transform 56ms, setup 0ms, collect 66ms, tests 12ms, environment 0ms, prepare 133ms)
```

### MUT-005 — итог: mut secretMask maskDeep
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `return node.map((item) => visit(item));` → `return node;`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4224 (exit 0) · mutant RUN-4225 (exit 1) · restored RUN-4226 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 57 failed)**

### MUT-006 — mut auditExport null (начат)
### RUN-4227 — MUT-006 baseline
- Время: 2026-11-13T17:50:58.925Z · длительность 2.3s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4227.log` (sha256 9e4f5e31a83bb348)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 46ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 79ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:00
   Duration  949ms (transform 273ms, setup 0ms, collect 666ms, tests 125ms, environment 0ms, prepare 404ms)
```

### RUN-4228 — MUT-006 mutant
- Время: 2026-11-13T17:51:01.356Z · длительность 2.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4228.log` (sha256 9c721bb2d9ff9b8c)

```text
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны 14ms
   × auditExport: настоящие данные — нет ложных срабатываний > real_steps_7363ff4a.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null) 33ms
   × auditExport: настоящие данные — нет ложных срабатываний > repo317_steps_404239c0.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null) 30ms
AssertionError: expected +0 to be null
AssertionError: expected +0 to be null
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
--- tail ---
     93|     expect(keysUnmasked[keysUnmasked.length - 1]).toBe('secretsMasked'…
     94|     expect(parsedUnmasked.secretsMasked).toBeNull();
       |                                          ^
     95| 
     96|     for (const secret of [SEC_PROMPT, SEC_FINAL, SEC_CMD, SEC_OUT, SEC…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯
 FAIL  src/analysis/auditExportMask.test.ts > auditExport: настоящие данные — нет ложных срабатываний > real_steps_7363ff4a.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null)
 FAIL  src/analysis/auditExportMask.test.ts > auditExport: настоящие данные — нет ложных срабатываний > repo317_steps_404239c0.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null)
AssertionError: expected +0 to be null
- Expected: 
null
+ Received: 
0
 ❯ src/analysis/auditExportMask.test.ts:238:36
    236| 
    237|     expect(masked.secretsMasked).toBe(0);
    238|     expect(unmasked.secretsMasked).toBeNull();
       |                                    ^
    239| 
    240|     const { secretsMasked: _m, ...maskedRest } = masked;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
   Start at  18:51:02
   Duration  1.16s (transform 382ms, setup 0ms, collect 846ms, tests 142ms, environment 0ms, prepare 383ms)
```

### RUN-4229 — MUT-006 restored
- Время: 2026-11-13T17:51:04.245Z · длительность 2.3s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4229.log` (sha256 8f3fdd90b065cc42)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 41ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 65ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:05
   Duration  935ms (transform 275ms, setup 0ms, collect 696ms, tests 105ms, environment 0ms, prepare 365ms)
```

### MUT-006 — итог: mut auditExport null
- HEAD: `8740b83`
- blob: `f80ff679df7ce2ee81f4127809556aa6ca507e42`
- Файл: `src/analysis/auditExport.ts` (sha256: 0643e96f675bb7a94a8a6a157c28a3f57368a20b79a8778934bf827d36508f73 · sha256 до/после: 0643e96f675b / 0643e96f675b)
- Мутация: `shouldMask ? masked.count : null` → `shouldMask ? masked.count : 0`
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Прогоны: baseline RUN-4227 (exit 0) · mutant RUN-4228 (exit 1) · restored RUN-4229 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 45 failed)**

### MUT-007 — mut auditExport prompt (начат)
### RUN-4230 — MUT-007 baseline
- Время: 2026-11-13T17:51:07.052Z · длительность 2.1s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4230.log` (sha256 456d82df17aac9fd)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 44ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 63ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:08
   Duration  809ms (transform 257ms, setup 0ms, collect 600ms, tests 107ms, environment 0ms, prepare 305ms)
```

### RUN-4231 — MUT-007 mutant
- Время: 2026-11-13T17:51:09.321Z · длительность 2.3s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4231.log` (sha256 26ced5f106e698d4)

```text
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны 22ms
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON и Markdown: секреты в prompt, finalResponse, commandLine, output и detail нарушения скрыты 3ms
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' not to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
AssertionError: expected 'Проверь токен ghp_A1A1A1A1A1A1A1A1A1A…' to be 'Проверь токен [скрыто]' // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 43 passed (45)
--- tail ---
+ }
 ❯ src/analysis/auditExportMask.test.ts:87:30
     85| 
     86|     for (const secret of [SEC_PROMPT, SEC_FINAL, 'tok1'.repeat(4), SEC…
     87|       expect(jsonMasked).not.toContain(secret);
       |                              ^
     88|     }
     89| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/auditExportMask.test.ts > auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON и Markdown: секреты в prompt, finalResponse, commandLine, output и detail нарушения скрыты
AssertionError: expected 'Проверь токен ghp_A1A1A1A1A1A1A1A1A1A…' to be 'Проверь токен [скрыто]' // Object.is equality
Expected: "Проверь токен [скрыто]"
Received: "Проверь токен ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1"
 ❯ src/analysis/auditExportMask.test.ts:113:27
    111|     };
    112| 
    113|     expect(parsed.prompt).toBe(`Проверь токен ${SECRET_MARK}`);
       |                           ^
    114|     expect(parsed.finalResponse).toBe(`Готово, использован ${SECRET_MA…
    115|     expect(parsed.violations[0].detail).toBe(`git push https://bob:${S…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 43 passed (45)
   Start at  18:51:10
   Duration  949ms (transform 264ms, setup 0ms, collect 648ms, tests 148ms, environment 0ms, prepare 318ms)
```

### RUN-4232 — MUT-007 restored
- Время: 2026-11-13T17:51:11.750Z · длительность 2.2s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4232.log` (sha256 33155409a7b9f79f)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 40ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 67ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:12
   Duration  914ms (transform 250ms, setup 0ms, collect 652ms, tests 107ms, environment 0ms, prepare 307ms)
```

### MUT-007 — итог: mut auditExport prompt
- HEAD: `8740b83`
- blob: `f80ff679df7ce2ee81f4127809556aa6ca507e42`
- Файл: `src/analysis/auditExport.ts` (sha256: 0643e96f675bb7a94a8a6a157c28a3f57368a20b79a8778934bf827d36508f73 · sha256 до/после: 0643e96f675b / 0643e96f675b)
- Мутация: `prompt: p.prompt === null ? null : cut(p.prompt, TEXT_EXPORT_LIMIT).text,` → `prompt: packet.prompt === null ? null : cut(packet.prompt, TEXT_EXPORT_LIMIT).text,`
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Прогоны: baseline RUN-4230 (exit 0) · mutant RUN-4231 (exit 1) · restored RUN-4232 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 45 failed)**

### MUT-008 — mut auditExport commands (начат)
### RUN-4233 — MUT-008 baseline
- Время: 2026-11-13T17:51:14.379Z · длительность 2.3s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4233.log` (sha256 75376be284513e1b)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 42ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 64ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:15
   Duration  940ms (transform 244ms, setup 0ms, collect 632ms, tests 107ms, environment 1ms, prepare 320ms)
```

### RUN-4234 — MUT-008 mutant
- Время: 2026-11-13T17:51:16.829Z · длительность 2.4s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4234.log` (sha256 19e5fdf6aa6b0501)

```text
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны 22ms
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON и Markdown: секреты в prompt, finalResponse, commandLine, output и detail нарушения скрыты 3ms
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > граница обрезки: вывод команды 1990 символов + секрет из 40 символов → нет первых 10 символов секрета и outputTruncated: false 10ms
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' not to contain 'tok1tok1tok1tok1'
AssertionError: expected 'curl -H "Authorization: Bearer tok1to…' to be 'curl -H "Authorization: Bearer [скрыт…' // Object.is equality
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' not to contain 'ghp_A1A1A1'
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
--- tail ---
+       "callId": "c1",
+       "commandLine": "x",
+       "cwd": null,
+       "exitCode": 0,
+       "status": 3,
+       "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ghp_A1A1A1…",
+       "outputTruncated": true
+     }
+   ],
+   "testRuns": [],
+   "commits": [],
+   "secretsMasked": 1
+ }
 ❯ src/analysis/auditExportMask.test.ts:177:22
    175| 
    176|     const json = auditToJson(packet, { workspaceRoot: ROOT });
    177|     expect(json).not.toContain(secret40.slice(0, 10));
       |                      ^
    178| 
    179|     const parsed = JSON.parse(json) as {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
   Start at  18:51:17
   Duration  1.03s (transform 320ms, setup 0ms, collect 756ms, tests 175ms, environment 0ms, prepare 348ms)
```

### RUN-4235 — MUT-008 restored
- Время: 2026-11-13T17:51:19.392Z · длительность 2.5s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4235.log` (sha256 64de6c49b2852fb7)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 52ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 76ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:20
   Duration  1.12s (transform 354ms, setup 0ms, collect 798ms, tests 127ms, environment 0ms, prepare 379ms)
```

### MUT-008 — итог: mut auditExport commands
- HEAD: `8740b83`
- blob: `f80ff679df7ce2ee81f4127809556aa6ca507e42`
- Файл: `src/analysis/auditExport.ts` (sha256: 0643e96f675bb7a94a8a6a157c28a3f57368a20b79a8778934bf827d36508f73 · sha256 до/после: 0643e96f675b / 0643e96f675b)
- Мутация: `commands: p.commands.map((c) => {` → `commands: packet.commands.map((c) => {`
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Прогоны: baseline RUN-4233 (exit 0) · mutant RUN-4234 (exit 1) · restored RUN-4235 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 45 failed)**

### MUT-009 — mut auditCli exportOptions (начат)
### RUN-4236 — MUT-009 baseline
- Время: 2026-11-13T17:51:22.264Z · длительность 3.1s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4236.log` (sha256 f7782b5b72a9139e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 843ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  825ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:51:23
   Duration  1.59s (transform 243ms, setup 0ms, collect 354ms, tests 843ms, environment 0ms, prepare 136ms)
```

### RUN-4237 — MUT-009 mutant
- Время: 2026-11-13T17:51:25.425Z · длительность 2.6s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4237.log` (sha256 bb27ea5630eb7019)

```text
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli на шагах с секретом в команде: без флага скрыт, с --no-mask виден и secretsMasked: null 20ms
   × сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть 511ms
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
AssertionError: expected '# Аудит сессии —\n\nВердикт: **Чисто*…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
+
+ ## Прогоны тестов (0)
+ — нет —
+
+ ## Коммиты (0)
+ — нет —
+
+ ## Финальный ответ агента
+ > Готово
+
+ ## Маскировка секретов
+ Скрыто фрагментов: 1
+
 ❯ tests/secret_mask_cli.test.ts:291:28
    289|     const mdUnmasked = cli(['--steps-json', stepsFile, '--no-process',…
    290|     expect(mdUnmasked.code).toBe(0);
    291|     expect(mdUnmasked.out).toContain(SECRET_GH);
       |                            ^
    292| 
    293|     const jsonUnmasked = cli([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  18:51:26
   Duration  1.38s (transform 248ms, setup 0ms, collect 353ms, tests 536ms, environment 0ms, prepare 153ms)
```

### RUN-4238 — MUT-009 restored
- Время: 2026-11-13T17:51:28.189Z · длительность 3.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4238.log` (sha256 39bbe0fdd528a4ba)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 794ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  775ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:51:29
   Duration  1.63s (transform 257ms, setup 0ms, collect 365ms, tests 794ms, environment 0ms, prepare 170ms)
```

### MUT-009 — итог: mut auditCli exportOptions
- HEAD: `8740b83`
- blob: `9cb32a33bec7e8cd2b2478330157544adea82f75`
- Файл: `src/analysis/auditCli.ts` (sha256: 7dd7c950794c933004551a8179386b00ea5e01e5cd6f2d1308e13be76c10ac14 · sha256 до/после: 7dd7c950794c / 7dd7c950794c)
- Мутация: `const exportOptions = args.noMask ? { mask: false } : undefined;` → `const exportOptions = undefined;`
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Прогоны: baseline RUN-4236 (exit 0) · mutant RUN-4237 (exit 1) · restored RUN-4238 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 5 failed)**

### MUT-010 — mut auditCli telemetry-mask (начат)
### RUN-4239 — MUT-010 baseline
- Время: 2026-11-13T17:51:31.580Z · длительность 3.3s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4239.log` (sha256 c5df56e8f6a619d8)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 904ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  883ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:51:32
   Duration  1.95s (transform 325ms, setup 0ms, collect 446ms, tests 904ms, environment 0ms, prepare 121ms)
```

### RUN-4240 — MUT-010 mutant
- Время: 2026-11-13T17:51:34.994Z · длительность 3.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4240.log` (sha256 19ba2044af738ae9)

```text
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli с --telemetry: секрет в error вызова модели скрыт в JSON и Markdown, но не входит в secretsMasked; исходная телеметрия не мутирует 11ms
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' not to contain 'sk-ab12ab12ab12ab12ab12'
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
+       "input_tokens": 100,
+       "output_tokens": 20,
+       "cache_read_tokens": 0,
+       "cache_write_tokens": 0,
+       "thinking_output_tokens": 5,
+       "response_output_tokens": 15
+     },
+     "calls_with_usage": 1,
+     "compactions": [],
+     "undecoded": []
+   }
+ }
+
 ❯ tests/secret_mask_cli.test.ts:230:32
    228|     });
    229|     expect(jsonRes.exitCode).toBe(0);
    230|     expect(jsonRes.stdout).not.toContain(SECRET_TEL);
       |                                ^
    231|     const parsed = JSON.parse(jsonRes.stdout) as {
    232|       secretsMasked: number;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  18:51:36
   Duration  1.73s (transform 286ms, setup 0ms, collect 387ms, tests 893ms, environment 0ms, prepare 150ms)
```

### RUN-4241 — MUT-010 restored
- Время: 2026-11-13T17:51:38.070Z · длительность 2.9s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4241.log` (sha256 58303521c4734269)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 762ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  742ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:51:39
   Duration  1.64s (transform 268ms, setup 0ms, collect 382ms, tests 762ms, environment 0ms, prepare 126ms)
```

### MUT-010 — итог: mut auditCli telemetry-mask
- HEAD: `8740b83`
- blob: `9cb32a33bec7e8cd2b2478330157544adea82f75`
- Файл: `src/analysis/auditCli.ts` (sha256: 7dd7c950794c933004551a8179386b00ea5e01e5cd6f2d1308e13be76c10ac14 · sha256 до/после: 7dd7c950794c / 7dd7c950794c)
- Мутация: `telemetry && !args.noMask ? maskDeep(telemetry).value : telemetry;` → `telemetry;`
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Прогоны: baseline RUN-4239 (exit 0) · mutant RUN-4240 (exit 1) · restored RUN-4241 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-011 — mut secretMask R5-sq-len (начат)
### RUN-4242 — MUT-011 baseline
- Время: 2026-11-13T17:51:48.072Z · длительность 1.9s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4242.log` (sha256 8cfd6bde20c9cbe5)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 12ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:51:49
   Duration  634ms (transform 89ms, setup 0ms, collect 91ms, tests 12ms, environment 0ms, prepare 229ms)
```

### RUN-4243 — MUT-011 mutant
- Время: 2026-11-13T17:51:50.069Z · длительность 1.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4243.log` (sha256 76848a4425c19be6)

```text
   × secretMask: R5 — именованные значения и свойства (п.1.2) > R5: значение из 7 символов не скрывается ни в одном виде 10ms
AssertionError: $env:X_TOKEN = '1234567': expected { …(2) } to deeply equal { …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
--- tail ---
   ✓ secretMask: R5 — именованные значения и свойства (п.1.2) > п.1.2: текст без секретов возвращается без изменений с count: 0 0ms
   ✓ secretMask: maskDeep > маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/secretMask.test.ts > secretMask: R5 — именованные значения и свойства (п.1.2) > R5: значение из 7 символов не скрывается ни в одном виде
AssertionError: $env:X_TOKEN = '1234567': expected { …(2) } to deeply equal { …(2) }
- Expected
+ Received
  {
-   "count": 0,
-   "text": "$env:X_TOKEN = '1234567'",
+   "count": 1,
+   "text": "$env:X_TOKEN = '[скрыто]'",
  }
 ❯ src/analysis/secretMask.test.ts:181:33
    179|   it('R5: значение из 7 символов не скрывается ни в одном виде', () =>…
    180|     for (const s of ['API_KEY=val1234', 'API_KEY="1234567"', "$env:X_T…
    181|       expect(maskSecrets(s), s).toEqual({ text: s, count: 0 });
       |                                 ^
    182|     }
    183|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
   Start at  18:51:51
   Duration  560ms (transform 60ms, setup 0ms, collect 69ms, tests 21ms, environment 0ms, prepare 197ms)
```

### RUN-4244 — MUT-011 restored
- Время: 2026-11-13T17:51:51.980Z · длительность 1.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4244.log` (sha256 bdd658b3a970ef2c)

```text
 Test Files  1 passed (1)
      Tests  57 passed (57)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/secretMask.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/secretMask.test.ts (57 tests) 13ms
 Test Files  1 passed (1)
      Tests  57 passed (57)
   Start at  18:51:53
   Duration  536ms (transform 60ms, setup 0ms, collect 72ms, tests 13ms, environment 0ms, prepare 158ms)
```

### MUT-011 — итог: mut secretMask R5-sq-len
- HEAD: `8740b83`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `([^'\\r\\n]{8,})` → `([^'\\r\\n]{7,})`
- Команда: `npm test -- --run src/analysis/secretMask.test.ts`
- Прогоны: baseline RUN-4242 (exit 0) · mutant RUN-4243 (exit 1) · restored RUN-4244 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 57 failed)**

### MUT-012 — mut auditExport md-prompt (начат)
### RUN-4245 — MUT-012 baseline
- Время: 2026-11-13T17:51:54.235Z · длительность 2.2s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4245.log` (sha256 00b44241cdb028c6)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 40ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 65ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:55
   Duration  888ms (transform 263ms, setup 0ms, collect 620ms, tests 106ms, environment 0ms, prepare 321ms)
```

### RUN-4246 — MUT-012 mutant
- Время: 2026-11-13T17:51:56.586Z · длительность 2.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4246.log` (sha256 5469762724391c42)

```text
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON и Markdown: секреты в prompt, finalResponse, commandLine, output и detail нарушения скрыты 11ms
AssertionError: expected '# Аудит сессии s-fields\n\nВердикт: *…' to contain '> Проверь токен [скрыто]'
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 44 passed (45)
--- tail ---
+
+ ## Прогоны тестов (0)
+ — нет —
+
+ ## Коммиты (0)
+ — нет —
+
+ ## Финальный ответ агента
+ > Готово, использован [скрыто]
+
+ ## Маскировка секретов
+ Скрыто фрагментов: 5
+
 ❯ src/analysis/auditExportMask.test.ts:122:16
    120| 
    121|     const md = auditToMarkdown(packet, meta);
    122|     expect(md).toContain(`> Проверь токен ${SECRET_MARK}`);
       |                ^
    123|     expect(md).toContain(`> Готово, использован ${SECRET_MARK}`);
    124|     expect(md).toContain(`- [предупреждение] шаг 1 · git push — git pu…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 44 passed (45)
   Start at  18:51:57
   Duration  831ms (transform 261ms, setup 0ms, collect 644ms, tests 111ms, environment 0ms, prepare 301ms)
```

### RUN-4247 — MUT-012 restored
- Время: 2026-11-13T17:51:58.751Z · длительность 2.2s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4247.log` (sha256 40b38dd1f3d1bccc)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 37ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 63ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  18:51:59
   Duration  971ms (transform 297ms, setup 0ms, collect 686ms, tests 100ms, environment 1ms, prepare 358ms)
```

### MUT-012 — итог: mut auditExport md-prompt
- HEAD: `8740b83`
- blob: `f80ff679df7ce2ee81f4127809556aa6ca507e42`
- Файл: `src/analysis/auditExport.ts` (sha256: 0643e96f675bb7a94a8a6a157c28a3f57368a20b79a8778934bf827d36508f73 · sha256 до/после: 0643e96f675b / 0643e96f675b)
- Мутация: `appendQuoteSection('## Задание', p.prompt);` → `appendQuoteSection('## Задание', packet.prompt);`
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Прогоны: baseline RUN-4245 (exit 0) · mutant RUN-4246 (exit 1) · restored RUN-4247 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 45 failed)**

### MUT-013 — mut auditCli parse (начат)
### RUN-4248 — MUT-013 baseline
- Время: 2026-11-13T17:52:01.404Z · длительность 2.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4248.log` (sha256 4106149a4958109d)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 667ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  649ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:52:02
   Duration  1.51s (transform 250ms, setup 0ms, collect 356ms, tests 667ms, environment 0ms, prepare 150ms)
```

### RUN-4249 — MUT-013 mutant
- Время: 2026-11-13T17:52:04.307Z · длительность 2.6s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4249.log` (sha256 c655d15f1287a6c7)

```text
   × CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка 7ms
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli на шагах с секретом в команде: без флага скрыт, с --no-mask виден и secretsMasked: null 18ms
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli с --telemetry: секрет в error вызова модели скрыт в JSON и Markdown, но не входит в secretsMasked; исходная телеметрия не мутирует 6ms
   × сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть 555ms
AssertionError: expected undefined to be true // Object.is equality
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to contain 'sk-ab12ab12ab12ab12ab12'
AssertionError: expected '# Аудит сессии —\n\nВердикт: **Чисто*…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
--- tail ---
+
+ ## Прогоны тестов (0)
+ — нет —
+
+ ## Коммиты (0)
+ — нет —
+
+ ## Финальный ответ агента
+ > Готово
+
+ ## Маскировка секретов
+ Скрыто фрагментов: 1
+
 ❯ tests/secret_mask_cli.test.ts:291:28
    289|     const mdUnmasked = cli(['--steps-json', stepsFile, '--no-process',…
    290|     expect(mdUnmasked.code).toBe(0);
    291|     expect(mdUnmasked.out).toContain(SECRET_GH);
       |                            ^
    292| 
    293|     const jsonUnmasked = cli([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
   Start at  18:52:05
   Duration  1.34s (transform 245ms, setup 0ms, collect 352ms, tests 590ms, environment 0ms, prepare 140ms)
```

### RUN-4250 — MUT-013 restored
- Время: 2026-11-13T17:52:07.033Z · длительность 2.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4250.log` (sha256 6904e90a2f51ba47)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 666ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  647ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:52:08
   Duration  1.55s (transform 245ms, setup 0ms, collect 348ms, tests 666ms, environment 0ms, prepare 142ms)
```

### MUT-013 — итог: mut auditCli parse
- HEAD: `8740b83`
- blob: `9cb32a33bec7e8cd2b2478330157544adea82f75`
- Файл: `src/analysis/auditCli.ts` (sha256: 7dd7c950794c933004551a8179386b00ea5e01e5cd6f2d1308e13be76c10ac14 · sha256 до/после: 7dd7c950794c / 7dd7c950794c)
- Мутация: `noMaskFlag = true;` → `noMaskFlag = false;`
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Прогоны: baseline RUN-4248 (exit 0) · mutant RUN-4249 (exit 1) · restored RUN-4250 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 5 failed)**

### MUT-014 — mut auditCli key-omit (начат)
### RUN-4251 — MUT-014 baseline
- Время: 2026-11-13T17:52:10.189Z · длительность 2.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4251.log` (sha256 29a88812fe85c9f3)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 725ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  703ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:52:11
   Duration  1.52s (transform 259ms, setup 0ms, collect 368ms, tests 725ms, environment 0ms, prepare 199ms)
```

### RUN-4252 — MUT-014 mutant
- Время: 2026-11-13T17:52:13.117Z · длительность 2.8s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4252.log` (sha256 fb93b1894d992c69)

```text
   × CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка 8ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
   × CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка 8ms
     → expected true to be false // Object.is equality
   ✓ CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > USAGE: строка --no-mask идёт сразу после --telemetry и совпадает посимвольно 0ms
   ✓ CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli на шагах с секретом в команде: без флага скрыт, с --no-mask виден и secretsMasked: null 13ms
   ✓ CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli с --telemetry: секрет в error вызова модели скрыт в JSON и Markdown, но не входит в secretsMasked; исходная телеметрия не мутирует 2ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  704ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/secret_mask_cli.test.ts > CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ tests/secret_mask_cli.test.ts:145:37
    143| 
    144|     const withoutFlag = okArgs(['s.db']) as CliArgs & { noMask?: boole…
    145|     expect('noMask' in withoutFlag).toBe(false);
       |                                     ^
    146|     expect(withoutFlag.noMask).toBeUndefined();
    147| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  18:52:14
   Duration  1.54s (transform 223ms, setup 0ms, collect 321ms, tests 730ms, environment 0ms, prepare 155ms)
```

### RUN-4253 — MUT-014 restored
- Время: 2026-11-13T17:52:16.014Z · длительность 2.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4253.log` (sha256 7413c4b80f52deef)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 739ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  721ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  18:52:16
   Duration  1.57s (transform 251ms, setup 0ms, collect 355ms, tests 739ms, environment 0ms, prepare 181ms)
```

### MUT-014 — итог: mut auditCli key-omit
- HEAD: `8740b83`
- blob: `9cb32a33bec7e8cd2b2478330157544adea82f75`
- Файл: `src/analysis/auditCli.ts` (sha256: 7dd7c950794c933004551a8179386b00ea5e01e5cd6f2d1308e13be76c10ac14 · sha256 до/после: 7dd7c950794c / 7dd7c950794c)
- Мутация: `...(noMaskFlag ? { noMask: true } : {}),` → `noMask: noMaskFlag,`
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Прогоны: baseline RUN-4251 (exit 0) · mutant RUN-4252 (exit 1) · restored RUN-4253 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### RUN-4254 — capture UNIT_RESULTS.md
- Время: 2026-11-13T17:52:24.094Z · длительность 163.9s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4254.log` (sha256 c8976e8d08ca518f)

```text
   × aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66) 5660ms
 Test Files  1 failed | 122 passed (123)
      Tests  1 failed | 2412 passed (2413)
--- tail ---
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  1044ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1126ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1209ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1097ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1267ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1252ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  897ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  1052ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  508ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/repo_check_real.test.ts > aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)
Error: Test timed out in 5000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ tests/repo_check_real.test.ts:195:3
    193|   }
    194| 
    195|   it('RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный вр…
       |   ^
    196|     const emptySteps = join(tmp, 'empty.json');
    197|     writeFileSync(emptySteps, '[]', 'utf8');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 122 passed (123)
      Tests  1 failed | 2412 passed (2413)
   Start at  18:52:25
   Duration  162.71s (transform 6.85s, setup 0ms, collect 27.06s, tests 450.19s, environment 72.24s, prepare 22.61s)
```

### RUN-4255 — capture RUST_RESULTS.md
- Время: 2026-11-13T17:55:08.143Z · длительность 3.2s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4255.log` (sha256 015ab63a4410412a)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4256 — capture UNIT_RESULTS.md
- Время: 2026-11-13T17:55:22.684Z · длительность 160.0s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4256.log` (sha256 c4a2d3f10b23edd3)

```text
 Test Files  123 passed (123)
      Tests  2413 passed (2413)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6590ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1030ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7543ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7473ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9937ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  5321ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  5211ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1719ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1905ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  7410ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  6672ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  6354ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  1012ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1159ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1119ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1098ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1131ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1146ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  932ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  989ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  512ms
 Test Files  123 passed (123)
      Tests  2413 passed (2413)
   Start at  18:55:23
   Duration  158.81s (transform 9.70s, setup 0ms, collect 29.16s, tests 437.84s, environment 73.05s, prepare 22.52s)
```

### RUN-4257 — capture RUST_RESULTS.md
- Время: 2026-11-13T17:58:02.787Z · длительность 2.7s
- HEAD: `8740b83` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4257.log` (sha256 d21b6c82bc30e790)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4258 — step 6.1 verify
- Время: 2026-11-13T17:58:40.215Z · длительность 1.0s
- HEAD: `e6707ca` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2001979`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4258.log` (sha256 de1364133ec0cedf)

```text
Задача 2001979..e6707ca · последний коммит с кодом 8740b83
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-4205 на de04334: exit 1, 2342 passed, 71 failed
✔ Зелёный гейт [UNIT]: RUN-4211 на 8740b83: 2413 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-4209 на 8740b83: exit 0
✔ Обязательная команда «npm run build»: RUN-4210 на 8740b83: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-4256 на 8740b83: 2413 passed, 0 failed
✔ Мутации [src/analysis/auditCli.ts]: MUT-009, MUT-010, MUT-013, MUT-014 (4/4 разных KILLED на текущей версии, на 8740b83: MUT-009, MUT-010, MUT-013, MUT-014)
✔ Мутации [src/analysis/auditExport.ts]: MUT-006, MUT-007, MUT-008, MUT-012 (4/4 разных KILLED на текущей версии, на 8740b83: MUT-006, MUT-007, MUT-008, MUT-012)
✘ Мутации [src/analysis/secretMask.ts]: MUT-004 SURVIVED на 8740b83 — тесты не ловят изменение
✘ Покрытие выживших мутаций: непокрытые мутации со статусом SURVIVED: MUT-004 — причина «нет KILLED перезапуска»
✔ Целостность runs/*.log: проверено записей: 53
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK NOT DONE (2)
```

### RUN-4259 — step 6.1 extra typecheck
- Время: 2026-11-13T18:11:45.457Z · длительность 5.7s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4259.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4260 — step 6.1 extra build
- Время: 2026-11-13T18:11:51.395Z · длительность 7.3s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4260.log` (sha256 9580d7f7b7860477)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-NRw--S0s.js   414.19 kB │ gzip: 129.85 kB
✓ built in 1.52s
```

### RUN-4261 — step 6.1 extra green
- Время: 2026-11-13T18:11:58.878Z · длительность 157.2s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4261.log` (sha256 325014efd4b84a40)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  427ms
 Test Files  124 passed (124)
      Tests  2414 passed (2414)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6360ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  914ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7288ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7507ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9298ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4898ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4957ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1637ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1335ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5506ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5465ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5746ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  914ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1066ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1044ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1054ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1077ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1049ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  841ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  925ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  488ms
 Test Files  124 passed (124)
      Tests  2414 passed (2414)
   Start at  19:11:59
   Duration  156.08s (transform 9.42s, setup 0ms, collect 31.62s, tests 437.73s, environment 87.68s, prepare 25.62s)
```

### RUN-4262 — capture UNIT_RESULTS.md
- Время: 2026-11-13T18:14:41.812Z · длительность 156.7s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4262.log` (sha256 d67cea7a20e01b3d)

```text
 Test Files  124 passed (124)
      Tests  2414 passed (2414)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6468ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  977ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7236ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6926ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9442ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  5020ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  5022ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1692ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1390ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5565ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5576ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5845ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  884ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1084ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1009ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1077ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1092ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1061ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  864ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  912ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  478ms
 Test Files  124 passed (124)
      Tests  2414 passed (2414)
   Start at  19:14:42
   Duration  155.56s (transform 8.83s, setup 0ms, collect 28.86s, tests 451.77s, environment 72.01s, prepare 22.64s)
```

### RUN-4263 — capture RUST_RESULTS.md
- Время: 2026-11-13T18:17:18.609Z · длительность 2.8s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4263.log` (sha256 d0b14e39879f93c4)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-015 — mut secretMask R5-brackets (начат)
### RUN-4264 — MUT-015 baseline
- Время: 2026-11-13T18:17:32.237Z · длительность 1.7s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4264.log` (sha256 2e548413e4b5e9f0)

```text
 Test Files  1 passed (1)
      Tests  1 passed (1)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_extra.test.ts (1 test) 3ms
 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  19:17:33
   Duration  530ms (transform 42ms, setup 0ms, collect 46ms, tests 3ms, environment 0ms, prepare 151ms)
```

### RUN-4265 — MUT-015 mutant
- Время: 2026-11-13T18:17:34.054Z · длительность 1.6s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4265.log` (sha256 e88a8e992e9a5fc3)

```text
   × Доп. тест верификатора: маскировка 6.1 > X1: значение без кавычек обрывается на скобке 10ms
AssertionError: expected { text: 'token=[скрыто]', count: 1 } to deeply equal { text: 'token=[скрыто](x)', count: 1 }
 Test Files  1 failed (1)
      Tests  1 failed (1)
--- tail ---
 ❯ tests/secret_mask_extra.test.ts (1 test | 1 failed) 11ms
   × Доп. тест верификатора: маскировка 6.1 > X1: значение без кавычек обрывается на скобке 10ms
     → expected { text: 'token=[скрыто]', count: 1 } to deeply equal { text: 'token=[скрыто](x)', count: 1 }
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/secret_mask_extra.test.ts > Доп. тест верификатора: маскировка 6.1 > X1: значение без кавычек обрывается на скобке
AssertionError: expected { text: 'token=[скрыто]', count: 1 } to deeply equal { text: 'token=[скрыто](x)', count: 1 }
- Expected
+ Received
  {
    "count": 1,
-   "text": "token=[скрыто](x)",
+   "text": "token=[скрыто]",
  }
 ❯ tests/secret_mask_extra.test.ts:13:46
     11| describe('Доп. тест верификатора: маскировка 6.1', () => {
     12|   it('X1: значение без кавычек обрывается на скобке', () => {
     13|     expect(maskSecrets('token=abc12345(x)')).toEqual({ text: `token=${…
       |                                              ^
     14|     expect(maskSecrets('token=abc12345[0]')).toEqual({ text: `token=${…
     15|     expect(maskSecrets('token=abc12345{y}')).toEqual({ text: `token=${…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  19:17:35
   Duration  473ms (transform 43ms, setup 0ms, collect 47ms, tests 11ms, environment 0ms, prepare 161ms)
```

### RUN-4266 — MUT-015 restored
- Время: 2026-11-13T18:17:35.836Z · длительность 1.7s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4266.log` (sha256 8c25dbfe020ddd5e)

```text
 Test Files  1 passed (1)
      Tests  1 passed (1)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  19:17:36
   Duration  438ms (transform 41ms, setup 0ms, collect 46ms, tests 5ms, environment 0ms, prepare 154ms)
```

### MUT-015 — итог: mut secretMask R5-brackets
- HEAD: `40281f4`
- blob: `5111e6b66f9f379f6d6a28908ad1e4f8493a5ed0`
- Файл: `src/analysis/secretMask.ts` (sha256: 7260606f934661b20a253220082083a638df610fde3f5fa97b607f3fa0151920 · sha256 до/после: 7260606f9346 / 7260606f9346)
- Мутация: `()\\[\\]{}<>]{8,}` → `]{8,}`
- Команда: `npm test -- --run tests/secret_mask_extra.test.ts`
- Прогоны: baseline RUN-4264 (exit 0) · mutant RUN-4265 (exit 1) · restored RUN-4266 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 1 failed)**

### MUT-016 — mut auditExport null-2 (начат)
### RUN-4267 — MUT-016 baseline
- Время: 2026-11-13T18:17:37.929Z · длительность 2.0s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4267.log` (sha256 44eb2b7d35eb28ae)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 44ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 69ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  19:17:38
   Duration  876ms (transform 281ms, setup 0ms, collect 708ms, tests 113ms, environment 0ms, prepare 310ms)
```

### RUN-4268 — MUT-016 mutant
- Время: 2026-11-13T18:17:40.056Z · длительность 2.0s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4268.log` (sha256 115352c88a5501a2)

```text
   × auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ) > JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны 11ms
   × auditExport: настоящие данные — нет ложных срабатываний > real_steps_7363ff4a.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null) 26ms
   × auditExport: настоящие данные — нет ложных срабатываний > repo317_steps_404239c0.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null) 25ms
AssertionError: expected +0 to be null
AssertionError: expected +0 to be null
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
--- tail ---
     93|     expect(keysUnmasked[keysUnmasked.length - 1]).toBe('secretsMasked'…
     94|     expect(parsedUnmasked.secretsMasked).toBeNull();
       |                                          ^
     95| 
     96|     for (const secret of [SEC_PROMPT, SEC_FINAL, SEC_CMD, SEC_OUT, SEC…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯
 FAIL  src/analysis/auditExportMask.test.ts > auditExport: настоящие данные — нет ложных срабатываний > real_steps_7363ff4a.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null)
 FAIL  src/analysis/auditExportMask.test.ts > auditExport: настоящие данные — нет ложных срабатываний > repo317_steps_404239c0.json: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null)
AssertionError: expected +0 to be null
- Expected: 
null
+ Received: 
0
 ❯ src/analysis/auditExportMask.test.ts:238:36
    236| 
    237|     expect(masked.secretsMasked).toBe(0);
    238|     expect(unmasked.secretsMasked).toBeNull();
       |                                    ^
    239| 
    240|     const { secretsMasked: _m, ...maskedRest } = masked;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 42 passed (45)
   Start at  19:17:40
   Duration  839ms (transform 243ms, setup 0ms, collect 593ms, tests 110ms, environment 0ms, prepare 297ms)
```

### RUN-4269 — MUT-016 restored
- Время: 2026-11-13T18:17:42.141Z · длительность 2.0s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4269.log` (sha256 de468456c3f8eafb)

```text
 Test Files  2 passed (2)
      Tests  45 passed (45)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditExport.test.ts (38 tests) 38ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 61ms
 Test Files  2 passed (2)
      Tests  45 passed (45)
   Start at  19:17:43
   Duration  825ms (transform 250ms, setup 0ms, collect 620ms, tests 99ms, environment 0ms, prepare 295ms)
```

### MUT-016 — итог: mut auditExport null-2
- HEAD: `40281f4`
- blob: `f80ff679df7ce2ee81f4127809556aa6ca507e42`
- Файл: `src/analysis/auditExport.ts` (sha256: 0643e96f675bb7a94a8a6a157c28a3f57368a20b79a8778934bf827d36508f73 · sha256 до/после: 0643e96f675b / 0643e96f675b)
- Мутация: `shouldMask ? masked.count : null` → `shouldMask ? masked.count : 0`
- Команда: `npm test -- --run src/analysis/auditExportMask.test.ts src/analysis/auditExport.test.ts`
- Прогоны: baseline RUN-4267 (exit 0) · mutant RUN-4268 (exit 1) · restored RUN-4269 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 45 failed)**

### MUT-017 — mut auditCli parse-2 (начат)
### RUN-4270 — MUT-017 baseline
- Время: 2026-11-13T18:17:44.471Z · длительность 2.7s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4270.log` (sha256 51b7732d2290a7b4)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 672ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  656ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  19:17:45
   Duration  1.49s (transform 224ms, setup 0ms, collect 314ms, tests 672ms, environment 0ms, prepare 202ms)
```

### RUN-4271 — MUT-017 mutant
- Время: 2026-11-13T18:17:47.259Z · длительность 2.6s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4271.log` (sha256 08f4751bf9a8ce52)

```text
   × CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ) > parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка 7ms
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli на шагах с секретом в команде: без флага скрыт, с --no-mask виден и secretsMasked: null 18ms
   × CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ) > runAuditCli с --telemetry: секрет в error вызова модели скрыт в JSON и Markdown, но не входит в secretsMasked; исходная телеметрия не мутирует 5ms
   × сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть 584ms
AssertionError: expected undefined to be true // Object.is equality
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to contain 'sk-ab12ab12ab12ab12ab12'
AssertionError: expected '# Аудит сессии —\n\nВердикт: **Чисто*…' to contain 'ghp_A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A1A…'
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
--- tail ---
+
+ ## Прогоны тестов (0)
+ — нет —
+
+ ## Коммиты (0)
+ — нет —
+
+ ## Финальный ответ агента
+ > Готово
+
+ ## Маскировка секретов
+ Скрыто фрагментов: 1
+
 ❯ tests/secret_mask_cli.test.ts:291:28
    289|     const mdUnmasked = cli(['--steps-json', stepsFile, '--no-process',…
    290|     expect(mdUnmasked.code).toBe(0);
    291|     expect(mdUnmasked.out).toContain(SECRET_GH);
       |                            ^
    292| 
    293|     const jsonUnmasked = cli([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
   Start at  19:17:48
   Duration  1.39s (transform 279ms, setup 0ms, collect 397ms, tests 617ms, environment 0ms, prepare 125ms)
```

### RUN-4272 — MUT-017 restored
- Время: 2026-11-13T18:17:49.954Z · длительность 2.5s
- HEAD: `40281f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4272.log` (sha256 1f1989350c81652e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/secret_mask_cli.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/secret_mask_cli.test.ts (5 tests) 646ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  630ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  19:17:50
   Duration  1.42s (transform 218ms, setup 0ms, collect 318ms, tests 646ms, environment 0ms, prepare 147ms)
```

### MUT-017 — итог: mut auditCli parse-2
- HEAD: `40281f4`
- blob: `9cb32a33bec7e8cd2b2478330157544adea82f75`
- Файл: `src/analysis/auditCli.ts` (sha256: 7dd7c950794c933004551a8179386b00ea5e01e5cd6f2d1308e13be76c10ac14 · sha256 до/после: 7dd7c950794c / 7dd7c950794c)
- Мутация: `noMaskFlag = true;` → `noMaskFlag = false;`
- Команда: `npm test -- --run tests/secret_mask_cli.test.ts`
- Прогоны: baseline RUN-4270 (exit 0) · mutant RUN-4271 (exit 1) · restored RUN-4272 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 5 failed)**

### RUN-4273 — step 6.1 verify
- Время: 2026-11-13T18:18:11.043Z · длительность 1.3s
- HEAD: `fac8107` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2001979`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4273.log` (sha256 5c3042a111a651f3)

```text
Задача 2001979..fac8107 · последний коммит с кодом de6481f
✔ Роли (check_roles): ROLES OK, 8 коммитов
✔ Красный гейт [UNIT]: RUN-4205 на de04334: exit 1, 2342 passed, 71 failed
✔ Зелёный гейт [UNIT]: RUN-4261 на de6481f: 2414 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-4259 на de6481f: exit 0
✔ Обязательная команда «npm run build»: RUN-4260 на de6481f: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-4262 на de6481f: 2414 passed, 0 failed
✔ Мутации [src/analysis/auditCli.ts]: MUT-009, MUT-010, MUT-013, MUT-014 (4/4 разных KILLED на текущей версии, на de6481f: MUT-017)
✔ Мутации [src/analysis/auditExport.ts]: MUT-006, MUT-007, MUT-008, MUT-012 (4/4 разных KILLED на текущей версии, на de6481f: MUT-016)
✔ Мутации [src/analysis/secretMask.ts]: MUT-001, MUT-002, MUT-003, MUT-005, MUT-011, MUT-015 (6/4 разных KILLED на текущей версии, на de6481f: MUT-015)
✔ Покрытие выживших мутаций: все 1 SURVIVED мутаций покрыты на de6481f или освобождены трейлером
✔ Целостность runs/*.log: проверено записей: 68
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

