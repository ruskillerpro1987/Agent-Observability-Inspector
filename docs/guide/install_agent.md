# Установка AOI (инструкция для ИИ-агента)

Эта инструкция предназначена для ИИ-агента, которому человек поручил установить и подключить MCP-сервер **AOI** (Agent Observability Inspector) в Google Antigravity.

**Общие правила выполнения:**

- Инструкция проверена на **Windows** и **Node.js 24**; работа на macOS и Linux вживую не проверялась. Если текущая система — не Windows, предупреди человека до начала и уточни пути и команды.
- Выполняй шаги строго по порядку и проверяй результат каждого шага до перехода к следующему.
- **Если любой шаг завершился с ошибкой — немедленно остановись, покажи человеку дословный вывод команды и спроси, как действовать дальше. Обходных путей не придумывай.**
- Не изменяй файлы репозитория AOI и не запускай ничего, кроме команд установки и проверки.

---

## Шаг 0. Спроси у человека до начала

До запуска каких-либо команд уточни у человека:

1. **В какую папку клонировать репозиторий AOI** (например, `C:\Tools\Agent-Observability-Inspector` или `F:\AI\Agent-Observability-Inspector`). Не выбирай путь самостоятельно.
2. Есть ли уже отдельно собранный бинарник `aoi_dump` (если да — его путь можно указать через переменную окружения `AOI_DUMP_BIN`, см. шаг 4).

---

## Шаг 1. Проверь инструменты окружения

Выполни в PowerShell:

```powershell
git --version
node -v
cargo --version
(Get-Command node).Source
```

**Проверка результата:**

- Все команды завершились с кодом `0`.
- Версия Node.js — **Node.js 24 или новее (проверено на Node.js 24; более старые версии не проверялись)**. Скрипт `scripts/aoi_mcp.mjs` использует `registerHooks` из `node:module`, поэтому версии ниже 24 могут не работать. Если версия ниже 24 или не найден `git` / `cargo` — остановись и сообщи человеку.
- Сохрани точный путь к `node.exe` из вывода `(Get-Command node).Source` для шага 4.

---

## Шаг 2. Склонируй репозиторий и установи зависимости

Подставь выбранную человеком папку `<TARGET_DIR>`:

```powershell
git clone https://github.com/ruskillerpro1987/Agent-Observability-Inspector.git "<TARGET_DIR>"
cd "<TARGET_DIR>"
npm ci
```

**Проверка результата:**

- Обе команды завершились с кодом `0`.
- Предупреждения npm про `vulnerabilities` и `install-scripts` при коде выхода `0` — не ошибка; `npm audit fix` не запускай.
- В `<TARGET_DIR>` существуют файлы `package.json`, `scripts/aoi_mcp.mjs`, `src-tauri/Cargo.toml` и папка `node_modules`.
- Получи и сохрани абсолютный путь к `scripts/aoi_mcp.mjs`:

```powershell
(Resolve-Path scripts/aoi_mcp.mjs).Path
```

---

## Шаг 3. Собери `aoi_dump`

В папке `<TARGET_DIR>` выполни:

```powershell
cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml
```

**Проверка результата:**

- Команда завершилась с кодом `0`.
- Файл `src-tauri/target/release/aoi_dump.exe` существует (`Test-Path src-tauri/target/release/aoi_dump.exe` вернул `True`; на не-Windows — `src-tauri/target/release/aoi_dump`, не проверялось).

Для справки: порядок поиска `aoi_dump` в функции `resolveDumpCommand` (`scripts/aoi_mcp.mjs`): сначала `AOI_DUMP_BIN`, затем `src-tauri/target/release/aoi_dump.exe`, затем `src-tauri/target/debug/aoi_dump.exe`, иначе запасной `cargo run` (который часто не укладывается в таймаут и возвращает ошибку `aoi_dump не ответил за 120 с`).

---

## Шаг 4. Аккуратно добавь `aoi` в `~/.gemini/config/mcp_config.json`

Конфиг MCP Antigravity находится по пути `~/.gemini/config/mcp_config.json` (на Windows — `$HOME\.gemini\config\mcp_config.json`).

**Обязательные правила безопасности при правке конфига:**

1. **Сделай резервную копию файла до правки** (если файл существует):
   ```powershell
   $cfgPath = Join-Path $HOME ".gemini\config\mcp_config.json"
   if (Test-Path $cfgPath) {
     Copy-Item -LiteralPath $cfgPath -Destination "$cfgPath.bak" -Force
   }
   ```
2. **Не выводи содержимое `~/.gemini/config/mcp_config.json` и других серверов в чат** — в записях других серверов могут храниться секретные ключи и токены.
3. **Не изменяй и не удаляй другие ключи и другие серверы в `mcpServers`.** Добавь или обнови **только** ключ `aoi` внутри объекта `mcpServers` (если файла или объекта `mcpServers` не было — создай их).
   - Формат записи `aoi`:
     ```json
     "aoi": {
       "type": "stdio",
       "command": "<абсолютный путь к node.exe>",
       "args": ["<абсолютный путь к scripts/aoi_mcp.mjs>"]
     }
     ```
   - Если бинарник `aoi_dump` расположен не в стандартной папке `src-tauri/target/release/`, добавь в запись `"aoi"` поле:
     ```json
     "env": {
       "AOI_DUMP_BIN": "<абсолютный путь к aoi_dump.exe>"
     }
     ```
   - Если в `mcpServers` уже есть ключ `aoi` — остановись и спроси у человека, перезаписывать ли его.
4. **Проверь после правки, что JSON читается и ключ `aoi` на месте**, не печатая чужие серверы:
   ```powershell
   $parsed = Get-Content -Raw -LiteralPath $cfgPath | ConvertFrom-Json
   $parsed.mcpServers.aoi | ConvertTo-Json -Depth 4
   ```

**Проверка результата:**

- `ConvertFrom-Json` завершился без ошибки.
- В выводе показана только запись `aoi` с верными `command` и `args`.
- Резервная копия `$cfgPath.bak` создана (если файл существовал до правки).

---

## Шаг 5. Попроси человека перезапустить Antigravity

Агент не может сам перезапустить Google Antigravity. **Остановись** и попроси человека:

1. Полностью закрыть все окна Google Antigravity (включая значок в области уведомлений, если он есть).
2. Открыть Google Antigravity заново.
3. Начать новую сессию и сообщить, что перезапуск выполнен (чтобы выполнить шаг 6).

---

## Шаг 6. Проверь инструменты после перезапуска

В новой сессии после перезапуска Antigravity:

1. Убедись, что среди подключённых MCP-инструментов сервера `aoi` доступны все **семь** инструментов (`src/analysis/mcpServer.ts`):
   - `audit_session`
   - `list_sessions`
   - `list_subagents`
   - `check_subagent`
   - `check_all_subagents`
   - `get_steps`
   - `report_aoi_mistake`
   Если какого-то инструмента нет — остановись и сообщи человеку, каких именно инструментов не видно.
2. Выполни `list_sessions` — пробный вызов для проверки работы сервера (без параметров: по умолчанию сервер читает `~/.gemini/antigravity/conversations`, см. `scripts/aoi_mcp.mjs`).

**Что считать успехом:**

- Все 7 инструментов видны в списке инструментов сессии.
- Пробный вызов `list_sessions` завершился без ошибки (`isError` отсутствует или `false`) и вернул JSON с полями `dir`, `total` и массивом `sessions` (пустой массив `[]` при `total: 0` — это нормальный успешный ответ, если в папке ещё нет `.db`-файлов).
- Если вызов вернул ошибку (например, `aoi_dump не ответил за 120 с`, `Не удалось прочитать папку «…»` и т. д.) — остановись и передай человеку дословный текст ошибки без попыток обхода.

Сообщи человеку об успешной установке, указав путь к папке AOI, путь к резервной копии конфига (если делалась) и итог пробного вызова `list_sessions` (папка и число найденных сессий).
