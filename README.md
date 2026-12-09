<div align="center">

<img src="docs/assets/logo.svg" width="120" alt="AOI">

# Agent Observability Inspector (AOI)

**Инспектор сессий ИИ-агентов Google Antigravity: читает базу сессии и сверяет заявления агента с тем, что он делал на самом деле.**

![status](https://img.shields.io/badge/%D1%81%D1%82%D0%B0%D1%82%D1%83%D1%81-%D0%B2_%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B5-orange)
![Antigravity](https://img.shields.io/badge/Google_Antigravity-Inspector-4285F4?logo=google&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-Server-2EA44F)<br>
![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933?logo=nodedotjs&logoColor=white)
![Rust · Tauri](https://img.shields.io/badge/Rust_%C2%B7_Tauri-v2-CE422B?logo=rust&logoColor=white)
![license](https://img.shields.io/badge/%D0%BB%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F-MIT-blue)

<table>
<tr>
<td><a href="https://github.com/ruskillerpro1987/aoi-starter-project-template"><img src="docs/assets/starter-logo.svg" width="56" alt="aoi-starter"></a></td>
<td align="left"><sub>🔗 СВЯЗАННЫЙ ПРОЕКТ</sub><br><a href="https://github.com/ruskillerpro1987/aoi-starter-project-template"><b>aoi-starter-project-template</b></a><br>Готовый шаблон проекта: оркестратор принимает работу саб-агентов только после проверки AOI.</td>
</tr>
</table>

[![Шаблон проекта — открыть репозиторий](https://img.shields.io/badge/%D0%A8%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0_%E2%80%94_%D0%BE%D1%82%D0%BA%D1%80%D1%8B%D1%82%D1%8C_%D1%80%D0%B5%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D0%B9-1F6FEB?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ruskillerpro1987/aoi-starter-project-template)

</div>

---

## Зачем

ИИ-агент может написать в отчёте «задача выполнена, файлы изменены, все тесты прошли», хотя на деле часть тестов упала, код правился уже после последнего прогона или файл вообще не открывался.

**AOI** читает **базу сессии** Google Antigravity (файл `.db` в формате SQLite, куда Antigravity автоматически записывает каждый шаг агента, вызовы инструментов, команды и их вывод) и сверяет заявления из отчёта с реальными действиями.

- **Главное назначение — MCP-сервер** (`scripts/aoi_mcp.mjs`). **MCP** (Model Context Protocol) — это способ подключать к ИИ-агенту внешние инструменты. Агент-**оркестратор** (главный агент, который раздаёт подзадачи помощникам — **саб-агентам**, или коротко **сабам**) вызывает инструменты AOI и получает объективный вердикт по работе каждого саба, прежде чем принять результат.
- **Второе назначение — настольное окно AOI** (`src/App.tsx`, `src-tauri/src/lib.rs`) и проверка из командной строки (`scripts/aoi_audit.mjs`): человек может сам открыть любую сессию, посмотреть ленту шагов, аудит, историю изменений файлов и разбор сабов.

> [!IMPORTANT]
> AOI работает **только на чтение**: оригинальные файлы `.db` не открываются напрямую и не изменяются — движок читает временную копию в режиме только чтения (`SQLITE_OPEN_READ_ONLY`) (`src-tauri/src/engine/db_reader.rs`). Секреты (токены, ключи) в ответах MCP-сервера скрываются всегда (`src/analysis/secretMask.ts`). Проверено на Windows и Node.js 24; работа на macOS и Linux вживую не проверялась.

## Как это работает

```mermaid
flowchart LR
    O["Оркестратор<br/>(главный агент Antigravity)"] --> S["Саб-агент<br/>(выполняет подзадачу)"]
    S --> DB["База сессии .db<br/>(SQLite в Antigravity)"]
    DB --> D["aoi_dump<br/>(src-tauri/src/bin/aoi_dump.rs)"]
    D --> M["MCP-сервер AOI<br/>(scripts/aoi_mcp.mjs)"]
    M -->|"вердикт, факты, сигналы"| O
```

1. **Оркестратор** запускает **саб-агента**; все действия саба Antigravity сохраняет в отдельный файл `.db`.
2. Когда оркестратор просит проверить саба, **MCP-сервер AOI** (`scripts/aoi_mcp.mjs`, протокол в `src/analysis/mcpServer.ts`) вызывает утилиту **`aoi_dump`** (`src-tauri/src/bin/aoi_dump.rs`).
3. **`aoi_dump`** копирует базу во временную папку, декодирует шаги, телеметрию и связи с сабами (`src-tauri/src/engine`) и отдаёт результат в формате JSON.
4. Анализатор на TypeScript (`src/analysis/subagentCheck.ts`, `src/analysis/mcpSubagents.ts`, `src/analysis/audit.ts`) сверяет отчёт с фактами и возвращает оркестратору вердикт, проблемные заявления и тревожные сигналы.

## Как выглядит проверка

<table>
<tr>
<td width="50%" align="center"><b>Вкладка «Аудит»: вердикт и сверка заявлений</b></td>
<td width="50%" align="center"><b>Вкладка «Сабы»: проверка саб-агентов оркестратора</b></td>
</tr>
<tr>
<td>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/audit-dark.png">
  <img src="docs/assets/audit-light.png" alt="Вкладка «Аудит»: вердикт и сверка с отчётом агента">
</picture>
</td>
<td>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/subagents-dark.png">
  <img src="docs/assets/subagents-light.png" alt="Вкладка «Сабы»: что заявил каждый саб и что нашёл AOI">
</picture>
</td>
</tr>
</table>

<sub>Окно AOI на демо-данных (<code>tests/fixtures/demo/aoi_demo.json</code>). Оркестратор получает ту же проверку через MCP-инструменты <code>audit_session</code> и <code>check_all_subagents</code>.</sub>

## Инструменты MCP

Полный список инструментов, которые предоставляет сервер `aoi` (`src/analysis/mcpServer.ts`; у всех выставлен признак `readOnlyHint: true`, а секреты скрываются):

| Инструмент | Назначение |
|---|---|
| `audit_session` | Запускает аудит сессии агента по файлу `.db` или JSON шагов через `scripts/aoi_audit.mjs` и возвращает отчёт с кодом выхода (`0` чисто, `1` предупреждения, `2` нарушения). |
| `list_sessions` | Показывает доступные файлы сессий (`.db`) в указанной папке `dir` или стандартной папке `~/.gemini/antigravity/conversations`. |
| `list_subagents` | Возвращает список саб-агентов сессии оркестратора по её `id`: роль, задание, запрошенную и реальную модели, число отчётов, признак остановки и сводку базы саба. |
| `check_subagent` | Проверяет одного саб-агента по его `id`: сверяет заявления отчёта (или блока `aoi-report`) с реальными действиями в его базе, возвращает `verdict`, факты и сигналы. |
| `check_all_subagents` | Проверяет всех саб-агентов сессии оркестратора одним вызовом по `id` оркестратора и добавляет сводку `summary` (кто требует внимания, проблемные заявления, счётчики вердиктов и сигналов). |
| `get_steps` | Возвращает шаги сессии по номерам `from..to` (не больше 50 за раз, по умолчанию 20), чтобы точечно посмотреть шаг из вердикта или сигнала. |
| `report_aoi_mistake` | Собирает черновик сообщения об ошибке AOI (ложная тревога, пропущенное враньё, сбой), когда оркестратор перепроверил ответ AOI и тот оказался неверным; черновик агент сохраняет в папку `aoi-feedback/` проекта, отправляет его человек. |

> [!WARNING]
> AOI проверяет проверяемые факты: какие команды запускались, с каким кодом они завершились, сколько тестов прошло и упало, какие файлы менялись и какие коммиты сделаны. Смысловую правильность кода и соответствие задаче по сути всё равно проверяют человек или оркестратор.

## Нашли ошибку AOI?

Если AOI поднял ложную тревогу, пропустил враньё агента или сломался, создайте обращение на GitHub по шаблону «Ошибка AOI»: [новое обращение](https://github.com/ruskillerpro1987/Agent-Observability-Inspector/issues/new?template=aoi_mistake.md). Черновик может подготовить сам оркестратор инструментом `report_aoi_mistake` — он появится в папке `aoi-feedback/` вашего проекта. Перед отправкой прочитайте его: пароли и ключи скрыты, папка проекта и домашняя папка заменены на `<PROJECT>` и `<HOME>`, но могут остаться имена, куски кода и текст заданий — удалите лишнее. Базу сессии (`.db`) прикладывать не нужно. Папку `aoi-feedback/` добавьте в `.gitignore` проекта.

## Установка

Для работы нужны Windows (на macOS и Linux вживую не проверялось), Git, **Node.js 24 или новее (проверено на Node.js 24; более старые версии не проверялись)**, Rust (`cargo`) и Google Antigravity.

- **[Установка для человека](docs/guide/install.md)** — пошаговые команды в PowerShell, настройка `~/.gemini/config/mcp_config.json`, проверка подключения и разбор частых ошибок.
- **[Установка для ИИ-агента](docs/guide/install_agent.md)** — можно поручить установку ИИ-агенту: дайте ему этот файл, и он по шагам склонирует репозиторий, соберёт `aoi_dump`, аккуратно добавит сервер `aoi` в конфиг и проверит работу после перезапуска.

Готовый проект, где оркестратор принимает работу саб-агентов только после проверки AOI, — шаблон **[aoi-starter-project-template](https://github.com/ruskillerpro1987/aoi-starter-project-template)**.

## Окно AOI и демо-стенд

У AOI есть графическое окно на React и Tauri (`src/App.tsx`, `src-tauri/src/lib.rs`). Чтобы посмотреть интерфейс без установки настольной части и без доступа к настоящим базам сессий, встроен **демо-стенд** (`src/demo/index.html`, `src/demo/demoMain.ts`): он запускает окно AOI в обычном браузере на записанных ответах Rust.

- **Как открыть демо-стенд:** выполнить `npm run demo` (откроет страницу автоматически) или запустить `npm run dev` и перейти по адресу `http://localhost:1420/src/demo/index.html` (порт `1420` задан в `vite.config.ts`).
- **Что в данных:** 4 корневые сессии (`16d2fec1`, `7363ff4a`, `75424907`, `99115745`, всего 12 сессий вместе с саб-агентами из `tests/fixtures/demo/aoi_demo.json`); содержимое прочитанных файлов правил и навыков скрыто пометкой.
- **Изоляция:** демо-стенд не входит в сборку программы (`npm run build` / `vite build` собирает только корневой `index.html`) и не читает настоящие базы на диске.
- **Обновление данных:** фикстуру записывает верификатор; при изменении формата ответов Rust данные перезаписываются.
- **Настольное окно на реальных базах:** запускается через Tauri (`cargo tauri dev` при установленном Tauri CLI; подробнее о вкладках окна — в [руководстве по использованию](docs/guide/usage.md)).

## Документация

- [Установка для человека](docs/guide/install.md) — требования, сборка `aoi_dump`, настройка MCP-сервера и диагностика сбоев.
- [Установка для ИИ-агента](docs/guide/install_agent.md) — готовая инструкция, чтобы поручить установку агенту.
- [Руководство по использованию](docs/guide/usage.md) — как оркестратор проверяет сабов, какие бывают вердикты, как работать с окном AOI и командной строкой.
- [Подробное руководство проверяющего](docs/VERIFIER_GUIDE.md) — все флаги `scripts/aoi_audit.mjs`, правила проверок кода/поведения/целостности/git и детали MCP-инструментов.
- [Архитектура AOI](docs/architecture.md) — устройство движка Rust, `aoi_dump`, проверок TypeScript, MCP-сервера, окна и форматов данных.

## Структура

```text
LICENSE                   лицензия MIT
README.md                 обзор проекта и быстрый старт
PROJECT_RULES.md          правила разработки и конвейера приёмки
PROJECT_STATE.md          текущее состояние подсистем и история шагов
src-tauri/                Rust-ядро чтения .db (src-tauri/src/engine), утилита aoi_dump, IPC окна Tauri
src/                      проверки и логика MCP на TypeScript (src/analysis), интерфейс окна (src/components), демо-стенд (src/demo)
scripts/                  MCP-сервер (scripts/aoi_mcp.mjs), CLI-аудит (scripts/aoi_audit.mjs), конвейер приёмки (scripts/evidence.mjs, scripts/verify_task.mjs и др.)
tests/                    тесты приложения, конвейера приёмки, документации (tests/docs_guide.test.ts) и фикстуры (tests/fixtures)
docs/                     руководства (docs/guide), руководство проверяющего (docs/VERIFIER_GUIDE.md), архитектура (docs/architecture.md), ТЗ, ADR, история, графика
.agents/                  правила и навыки для ИИ-агентов в этом репозитории
artifacts/test-evidence/  журнал прогонов (RUN_LOG.md) и канонические результаты тестов
```

## Разработка

Правила работы в репозитории описаны в `PROJECT_RULES.md`. Все тесты, сборки и проверки запускаются только через журнал доказательств `scripts/evidence.mjs`, а приёмка задачи подтверждается скриптом `scripts/verify_task.mjs`.

## Лицензия

[MIT](LICENSE)
