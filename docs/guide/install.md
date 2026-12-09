# Установка AOI (для человека)

Эта инструкция объясняет, как установить и подключить **AOI** (Agent Observability Inspector) к **Google Antigravity** на вашем компьютере. Программировать ничего не нужно — достаточно по очереди скопировать команды в окно терминала PowerShell.

Несколько терминов, которые встретятся ниже:

- **MCP-сервер** (Model Context Protocol) — небольшая фоновая программа, которая даёт ИИ-агенту дополнительные инструменты. Antigravity запускает её сам, когда вы начинаете сессию.
- **Оркестратор** и **саб-агент (саб)** — главный агент, который делит большую задачу на части, и подчинённые агенты-помощники.
- **База сессии (`.db`)** — файл базы данных SQLite, в который Antigravity сохраняет все шаги, команды и ответы агента.
- **`aoi_dump`** (`src-tauri/src/bin/aoi_dump.rs`) — вспомогательная программа в составе AOI на языке Rust, которая аккуратно (только на чтение) извлекает данные из файла `.db`.
- **JSON** — текстовый формат настроек в фигурных скобках `{ ... }`, где важны каждая кавычка и запятая.

> [!NOTE]
> Если не хотите настраивать всё вручную, можно поручить установку самому ИИ-агенту — передайте ему файл [инструкции для агента](install_agent.md).

---

## 1. Что нужно перед началом

- **Операционная система:** **Windows** (проверено вживую). Работа на macOS и Linux вживую не проверялась (пути и команды терминала там будут отличаться).
- **Git** — чтобы скачать код AOI с GitHub.
- **Node.js 24 или новее (проверено на Node.js 24; более старые версии не проверялись).** MCP-сервер (`scripts/aoi_mcp.mjs`) и CLI-аудит (`scripts/aoi_audit.mjs`) используют `registerHooks` из `node:module` для запуска TypeScript-модулей напрямую, поэтому старые версии Node.js могут не подойти.
- **Rust (`cargo`)** — нужен один раз для сборки `aoi_dump` (`src-tauri/Cargo.toml`) и при последующих обновлениях AOI.
- **Google Antigravity** — установленный клиент, куда подключается MCP-сервер.

Проверить, что Git, Node.js и Rust уже установлены, можно в PowerShell:

```powershell
git --version
node -v
cargo --version
```

**Как понять, что всё на месте:** каждая из трёх команд вывела номер версии без красной ошибки, а версия `node -v` начинается с `v24.` или выше.

---

## 2. Пошаговая установка

Откройте **PowerShell** и перейдите в папку, где хотите хранить AOI (например, `C:\Tools` или `F:\AI`).

### Шаг 1. Скачать репозиторий AOI

```powershell
git clone https://github.com/ruskillerpro1987/Agent-Observability-Inspector.git
cd Agent-Observability-Inspector
```

**Как понять, что шаг удался:** команда завершилась без ошибок, и внутри папки `Agent-Observability-Inspector` есть файлы `package.json`, `scripts/aoi_mcp.mjs` и `src-tauri/Cargo.toml`.

### Шаг 2. Установить зависимости Node.js

```powershell
npm ci
```

**Как понять, что шаг удался:** команда завершилась сообщением `added ... packages` без ошибок, в папке проекта появилась папка `node_modules`.

В конце npm может написать про уязвимости (`vulnerabilities`) и про `install-scripts` — это предупреждения, а не ошибка. Запускать `npm audit fix` не нужно.

### Шаг 3. Собрать программу чтения баз `aoi_dump`

```powershell
cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml
```

Первая сборка занимает 1–3 минуты — Rust скачивает и компилирует зависимости (в том числе встроенный SQLite).

**Как понять, что шаг удался:** в конце появилась строка ``Finished `release` profile ...``, и на диске появился исполняемый файл `src-tauri/target/release/aoi_dump.exe` (на macOS/Linux без `.exe` — не проверялось). Проверить наличие файла можно командой:

```powershell
Test-Path src-tauri/target/release/aoi_dump.exe
```

Ожидаемый ответ: `True`.

### Шаг 4. Добавить сервер `aoi` в настройки Antigravity

Сначала узнайте точный путь к `node.exe` и полный путь к файлу `scripts/aoi_mcp.mjs` в вашей папке AOI:

```powershell
(Get-Command node).Source
(Resolve-Path scripts/aoi_mcp.mjs).Path
```

Обычно путь к Node.js выглядит как `C:\Program Files\nodejs\node.exe`.

Теперь откройте файл настроек MCP: **`~/.gemini/config/mcp_config.json`** (на Windows это `C:\Users\<ваше_имя>\.gemini\config\mcp_config.json`). Если файла ещё нет, создайте его.

Перед правкой сохраните резервную копию файла:

```powershell
if (Test-Path "$HOME\.gemini\config\mcp_config.json") {
  Copy-Item "$HOME\.gemini\config\mcp_config.json" "$HOME\.gemini\config\mcp_config.json.bak"
}
```

Добавьте запись `"aoi"` внутрь раздела `mcpServers`, подставив **свои** пути из команд выше (в JSON обратный слэш `\` обязательно пишется двойным `\\`). Если в `mcpServers` уже есть другие серверы, поставьте запятую после предыдущей записи и не трогайте их:

```json
{
  "mcpServers": {
    "aoi": {
      "type": "stdio",
      "command": "C:\\Program Files\\nodejs\\node.exe",
      "args": ["C:\\path\\to\\Agent-Observability-Inspector\\scripts\\aoi_mcp.mjs"]
    }
  }
}
```

**Как понять, что шаг удался:** проверьте в PowerShell, что файл остался правильным JSON (без пропущенных запятых и лишних скобок):

```powershell
Get-Content -Raw "$HOME\.gemini\config\mcp_config.json" | ConvertFrom-Json | Out-Null
```

Если команда промолчала и не показала красной ошибки — формат файла правильный.

### Шаг 5. Полностью перезапустить Google Antigravity

Закройте все окна Google Antigravity (и убедитесь, что приложение не осталось висеть в области уведомлений рядом с часами), затем откройте его заново.

**Как понять, что шаг удался:** Antigravity запустился заново и перечитал `~/.gemini/config/mcp_config.json`.

### Шаг 6. Проверить, что агент видит инструменты AOI

Откройте **новую** сессию в Google Antigravity и напишите агенту:

> Перечисли доступные инструменты MCP-сервера `aoi` и вызови `list_sessions` для проверки.

**Как понять, что шаг удался:**

1. Агент видит все **семь** инструментов сервера `aoi` (список задан в `src/analysis/mcpServer.ts`):
   - `audit_session`
   - `list_sessions`
   - `list_subagents`
   - `check_subagent`
   - `check_all_subagents`
   - `get_steps`
   - `report_aoi_mistake`
2. Вызов `list_sessions` вернул JSON с полями `dir`, `total` и списком `sessions` (даже если список пустой, когда сохранённых сессий ещё нет — главное, что нет ошибки).

---

## 3. Где сервер ищет `aoi_dump` и когда нужен `AOI_DUMP_BIN`

По коду функции `resolveDumpCommand` в `scripts/aoi_mcp.mjs` (такой же порядок в `scripts/aoi_audit.mjs`) сервер ищет программу `aoi_dump` сверху вниз и берёт первый существующий файл:

1. Путь из переменной окружения `AOI_DUMP_BIN` (если она задана и не пуста).
2. `src-tauri/target/release/aoi_dump.exe` (на не-Windows — `src-tauri/target/release/aoi_dump`; не проверялось).
3. `src-tauri/target/debug/aoi_dump.exe` (на не-Windows — `src-tauri/target/debug/aoi_dump`; не проверялось).
4. Если ни один готовый файл не найден — запускается `cargo run --quiet --manifest-path src-tauri/Cargo.toml --bin aoi_dump -- <путь_к_db>`.

**Когда нужен `AOI_DUMP_BIN`:** если вы скопировали `aoi_dump.exe` в отдельную папку или собираете Rust-проекты в нестандартный каталог `target`. Поскольку MCP-клиенты обычно не передают серверу системные переменные окружения, путь указывают прямо в блоке `"env"` файла `~/.gemini/config/mcp_config.json`:

```json
"aoi": {
  "type": "stdio",
  "command": "C:\\Program Files\\nodejs\\node.exe",
  "args": ["C:\\path\\to\\Agent-Observability-Inspector\\scripts\\aoi_mcp.mjs"],
  "env": {
    "AOI_DUMP_BIN": "C:\\path\\to\\aoi_dump.exe"
  }
}
```

После изменения `~/.gemini/config/mcp_config.json` нужен полный перезапуск Antigravity.

---

## 4. Где лежат файлы сессий по умолчанию

Если не указывать папку вручную (параметр `dir`), MCP-сервер ищет файлы сессий `.db` в папке:

```text
~/.gemini/antigravity/conversations
```

На Windows это `C:\Users\<ваше_имя>\.gemini\antigravity\conversations`. Путь задан в `scripts/aoi_mcp.mjs` (`join(homedir(), '.gemini', 'antigravity', 'conversations')`).

---

## 5. Если что-то не так

### Агент не видит инструменты `aoi`

Чаще всего причина одна из четырёх:

1. **Antigravity не перезапущен полностью** — закройте все окна и значок в трее, затем запустите заново.
2. **Ошибка в JSON файла `~/.gemini/config/mcp_config.json`** (лишняя/пропущенная запятая или одиночный `\` вместо `\\`) — проверьте командой `ConvertFrom-Json` из шага 4.
3. **Неверный путь к `node.exe` или к `scripts/aoi_mcp.mjs`** — сверьте с выводом команд из шага 4.
4. **Слишком старая версия Node.js** — проверьте `node -v`; нужна Node.js 24 или новее (сервер использует `registerHooks` из `node:module` в `scripts/aoi_mcp.mjs`).

Локально проверить, что сам скрипт запускается без синтаксической ошибки, можно в папке AOI командой `npm run aoi:mcp`: если запуск прошёл чисто, окно просто затихнет в ожидании JSON-запросов (выход — `Ctrl+C`).

### Ошибка `aoi_dump не ответил за 120 с`

Источник текста: `scripts/aoi_mcp.mjs` (`DUMP_TIMEOUT_MS = 120_000`).

**Что это значит:** готовый файл `aoi_dump` не найден, поэтому сервер запустил запасной `cargo run`, и сборка Rust не успела завершиться за 120 секунд (или клиент Antigravity оборвал ожидание ещё раньше).

**Что делать:** выполните в папке AOI сборку вручную:

```powershell
cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml
```

Убедитесь, что файл `src-tauri/target/release/aoi_dump.exe` появился (или пропишите путь в `AOI_DUMP_BIN`), и повторите вызов инструмента.

### Ошибка `вывод aoi_dump не JSON: ...`

Источник текста: `scripts/aoi_mcp.mjs`.

**Что это значит:** в стандартный вывод `aoi_dump` попал не чистый JSON, а посторонний текст (например, сообщения компилятора при запуске через `cargo run`).

**Что делать:** соберите бинарник командой `cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml`, чтобы сервер вызывал готовый файл напрямую.

### Ошибка `aoi_dump: код выхода <N>` (или текст ошибки SQLite / запуска)

Источник текста: `scripts/aoi_mcp.mjs`, `src-tauri/src/bin/aoi_dump.rs`, `src-tauri/src/interfaces/session_ipc.rs`.

**Что это значит:** утилита `aoi_dump` не смогла запуститься (например, `spawn cargo ENOENT`, если готового файла нет и `cargo` не найден в `PATH`) либо не смогла открыть и разобрать базу `.db` (файл отсутствует, пуст, повреждён или остался заблокированным после 5 попыток чтения в `src-tauri/src/engine/db_reader.rs`).

**Что делать:** проверьте, что файл `.db` существует, и попробуйте запустить вручную:

```powershell
.\src-tauri\target\release\aoi_dump.exe "<полный_путь_к_файлу.db>"
```

Вывод покажет точную причину.

### Ошибка `Не удалось прочитать папку «…»: …` или `Сессия <id> не найдена: <путь>`

Источники текста: `src/analysis/mcpServer.ts` (для `list_sessions`), `src/analysis/mcpSubagents.ts` (для `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`), `src/analysis/mcpFeedback.ts` (для `report_aoi_mistake`).

**Что это значит:** папка `~/.gemini/antigravity/conversations` (или переданный `dir`) не существует, либо в ней нет файла `<id>.db`.

**Что делать:** вызовите `list_sessions`, чтобы увидеть реальные `id` сессий и путь к папке; если база лежит в другом месте, передайте её каталог параметром `dir`.

### Ошибка `Ошибка запуска аудита: ...` или `Ошибка аудита (код выхода ...)`

Источник текста: `src/analysis/mcpServer.ts` (таймаут 600 секунд в `scripts/aoi_mcp.mjs`).

**Что это значит:** инструмент `audit_session` не смог запустить `scripts/aoi_audit.mjs`, либо аудит завершился с кодом ошибки (`64` — неверные параметры, `66` — входной файл не читается, `нет` — превышен лимит 600 с).

**Что делать:** проверьте текст после двоеточия — он указывает, какой именно параметр или файл вызвал проблему.

---

## 6. Обновление AOI

Когда в репозитории выходят обновления, выполните в папке AOI:

```powershell
git pull
npm ci
cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml
```

Затем **полностью перезапустите Google Antigravity**, чтобы он запустил обновлённый `scripts/aoi_mcp.mjs`.

---

Дальше: [как пользоваться AOI](usage.md).
