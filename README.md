# Agent Observability Inspector (Pure Antigravity)

Локальное десктопное приложение для глубокого аудита, наблюдения и детекции обмана ИИ-агентов в среде Google Gemini Antigravity.

## Архитектурные принципы и особенности

1. **Единое ядро `antigravity_engine`**: Доменная модель напрямую отражает структуры хранения Antigravity (`trajectory_meta`, `steps`, Protobuf `step_payload`, `gen_metadata`, `transcript_full.jsonl`, `tasks/*.log`).
2. **Claim vs. Reality Matcher**: Автоматически сопоставляет утверждения агента в финальном ответе/отчёте (строку `Загружено: ...`, заявления о чтении файлов и прогоне тестов) с фактическими вызовами инструментов `view_file` и `run_command` в базе данных сессии.
3. **Единый источник истины по типам (Rust -> TypeScript)**: Доменные структуры описываются в Rust и экспортируются в TypeScript.
4. **Реальная эталонная фикстура**: Все тесты запускаются на реальном слепке базы данных сессии Antigravity (`tests/fixtures/real_session_sample.db`).

## Стек технологий

- **Backend**: Rust, Tauri v2, Tokio, rusqlite (`mode=ro`).
- **Frontend**: React 19, TypeScript, Zustand, Tailwind CSS / Shadcn UI.
- **Тестирование и доказательства**: Node.js Evidence Protocol (`scripts/evidence.mjs`), мутационный аудит (`scripts/mutation_check.mjs`).

## Структура репозитория

- `ANTIGRAVITY_STEP_BY_STEP_PLAN.md` — детальный пошаговый инженерный план реализации (24 микро-шага).
- `spec/` — спецификации, рецензии, архитектурные решения и аналитические отчёты.
- `PROJECT_RULES.md` — главный источник проектных правил, команд и архитектурных инвариантов.
- `PROJECT_STATE.md` — срез текущего состояния проекта, статус подсистем и реестр техдолга.
- `docs/` — архитектурная документация, шаблоны ролей и журнал инцидентов.
- `.agents/` — системные правила (`rules/`) и навыки (`skills/`) для агентов Antigravity.
- `scripts/` — скрипты evidence-пайплайна, проверки ролей и мутационного аудита.
- `artifacts/test-evidence/` — журнал запусков и канонические результаты тестов.
- `src-tauri/` — Rust-бэкенд приложения (инициализируется на Шаге 0.1).
- `src/` — React-фронтенд приложения (инициализируется на Шаге 0.1).
