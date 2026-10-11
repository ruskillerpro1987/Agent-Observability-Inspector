# PROJECT_RULES.md — Единый источник правил проекта

> **Этот файл — единственный источник проектных правил.**
> Файлы `GEMINI.md`, `CLAUDE.md`, `AGENTS.md` ссылаются сюда.
> Все агенты и разработчики обязаны следовать правилам, процедурам и инвариантам, описанным ниже и в каталоге `.agents/`.

---

## 1. Приоритет правил

1. **Безопасность (`.agents/rules/safety.md` / `~/.gemini/config/rules/safety.md`)**: наивысший приоритет, не переопределяется ничем.
2. **Проектные правила (`PROJECT_RULES.md`, `.agents/rules/*`, `.agents/skills/*`)**: определяют стандарты, инварианты, команды, пути и процедуры данного проекта.
3. **Глобальные правила Gemini (`~/.gemini/...`)**: фоновые правила общего поведения при отсутствии проектных уточнений. При расхождении побеждают проектные правила и skill `evidence-protocol`.

---

## 2. Команды проекта (Шаблон)

> Настройте команды под ваш стек (Node.js/TypeScript, Python, Rust, Go и т.д.) при инициализации проекта.

| Что | Команда |
|---|---|
| Dev (запуск в режиме разработки) | `<dev-command>` (напр. `npm run dev` / `cargo run` / `python main.py`) |
| Тесты (полный прогон / один файл) | `<test-command>` / `<test-single-command>` (напр. `npm test` / `pytest`) |
| Проверка типов (гейт каждого коммита) | `<typecheck-command>` (напр. `npx tsc --noEmit` / `mypy .` / `cargo check --tests`) |
| Линтер / форматирование | `<lint-command>` (напр. `npm run lint` / `cargo clippy` / `ruff check .`) |
| Сборка (гейт) / релиз | `<build-command>` (напр. `npm run build` / `cargo build --release`) |
| Baseline / журнал доказательств | `node scripts/evidence.mjs --reset`, затем `node scripts/evidence.mjs --label "<пункт>" -- "<команда>"` |
| Захват свидетельств на коммите H | `node scripts/capture_evidence.mjs` |
| Счёт тестов / проверка чувствительности | `node scripts/count_tests.mjs` / `node scripts/mutation_check.mjs` |
| Порт dev-сервера (если применимо) | `<PORT>` |

**Формат доказательств в `PROJECT_STATE.md`:** ссылка на `artifacts/test-evidence/<SUITE>_RESULTS.md` + коммит H. Сырой вывод тестов в `PROJECT_STATE.md` НЕ вставлять.

---

## 3. Где правила и инварианты

- **always_on (`.agents/rules/`)**:
  - `invariants.md` — архитектурные и системные инварианты (Non-Negotiable)
  - `test-evidence.md` — регламент доказательств тестов, Evidence Gate, трёхфазный коммит, PROJECT_STATE.md
  - `workflow.md` — сессия, пайплайн задач, Session Entry Guard, Team Mode, память и graphify
  - `coding-style.md` — стандарты чистоты кода (DRY, SOLID, типизация, обработка ошибок)
  - `safety.md` — безопасность ОС, процессов, переменных окружения и секретов
  - `behavior.md` — Coding Behavior Contract (Zero Guessing, Simplicity First, Surgical Changes, Fail Visibly, Executive Summary)
  - `roles.md` — разделение ролей Tester / Builder / Auditor и правило «готово только по verify_task»
- **по задаче (`.agents/rules/`)**:
  - `architecture.md` — архитектура модулей, data flow, границы слоёв и инварианты
- **пошаговые процедуры (`.agents/skills/`)**:
  - `evidence-protocol` — **обязательный протокол для любой TASK-сессии с доказательствами** (читать целиком до начала)
  - `team-roles` — три независимых агента: Tester пишет тесты, Builder — код, Auditor проверяет; гейты, check_roles, verify_task
  - `project-orchestration` — разделение ролей QA/Builder, Baseline Verification Gate, приёмный контроль
  - `peer-review` — независимый перекрёстный аудит работы другого агента (Zero-Trust, двухэтапный аудит, мутации, отсев хардкода)
  - `testing-modes` — TDD дизайн-режим vs режим починки, маркер `// SYNTHETIC-FIXTURE`
  - `task-bugfix` — пошаговый порядок исправления багов и регрессий
  - `task-new-module` — пошаговый порядок добавления новых модулей и функций
  - `task-analysis` — аудит и анализ без изменения кода
  - `task-verification` — приёмка и валидация перед объявлением задачи выполненной
  - `orchestrator` — правила оркестрации команды для `/teamwork-preview`
  - `karpathy-rules` — принципы практической разработки Андрея Карпатого
  - `compact` — компактификация контекста диалога
  - `find-skills` — поиск и установка навыков из экосистемы

---

## 4. Карта задач (Обязательно)

Любую задачу запускать так: `/teamwork-preview Задача: <...>`. Строго следуй `.agents/skills/orchestrator/SKILL.md`.

Перед началом работы определи тип задачи и открой (`view_file`) соответствующие скиллы из `.agents/skills/`.
Если задача сочетает несколько типов — открой все нужные. Если тип неясен — спроси, не гадай.

| Признаки задачи | Открыть |
|---|---|
| анализ, аудит, «почему», «разберись», обзор без правок кода | `task-analysis` |
| исправить ошибку, баг, «не работает», падает тест | `task-bugfix` + `testing-modes` |
| новый модуль, функция, фича, скелет | `task-new-module` + `testing-modes` |
| написать/починить тест, фикстуры, заглушки | `testing-modes` |
| проверить/принять готовую реализацию, «Готово» | `task-verification` (или `evidence-protocol`) |
| независимый аудит чужой работы / ревью саб-агента | `peer-review` |
| запуск командной работы через /teamwork-preview | `orchestrator` (+ карточки `docs/templates/roles/`) |
| делегирование саб-агентам, командная работа | `project-orchestration` (+ текст нужных скиллов целиком в промпт саб-агента) |
| задача меняет `src/` и выполняется несколькими агентами; назначена роль tester/builder/auditor | `team-roles` (+ `peer-review` для auditor) |
| TASK-сессия с полным доказательным циклом | `evidence-protocol` |

**Первая строка ответа на рабочую задачу:** `Загружено: <список открытых скиллов и проектных правил>`.

---

## 5. Definition of Done (DoD)

Готово = только TASK DONE от verify_task через evidence. Слова агента "готово" не считаются.

Задача считается выполненной **только при выполнении всех условий**:

1. **Главный запрет (Evidence First):** Категорически запрещено писать «готово», «тесты прошли», указывать число тестов или утверждать о работоспособности без прямого выполнения команды в текущей сессии через `node scripts/evidence.mjs` и ссылки на ID `RUN-NNN` в `artifacts/test-evidence/RUN_LOG.md`.
2. **Типизация и сборка:** Обязательный гейт перед коммитом — typecheck (`tsc --noEmit` / аналог), линтер и build проходят без ошибок и предупреждений.
3. **Реальные тесты:** Все тесты проектного сьюта зелёные в реальном терминале через `evidence.mjs`.
4. **Чувствительность тестов (Мутационный аудит):** Для каждого нового или изменённого теста логики проведена реальная мутация через `node scripts/mutation_check.mjs` с вердиктом `KILLED` (`MUT-NNN`). «Мысленные мутации» запрещены.
5. **Двух/трёхфазный регламент фиксации:**
   - **Фаза 1:** коммит рабочего кода и тестов (хэш H) без файлов отчётов.
   - **Фаза 2:** захват свидетельств на коммите H через `node scripts/capture_evidence.mjs`.
   - **Фаза 3:** коммит свидетельств (`PROJECT_STATE.md`, `artifacts/test-evidence/*`, отчёт).
6. **Целостность `PROJECT_STATE.md`:** Файл актуализирован и закоммичен (не оставлен `modified` в рабочем дереве).
7. **Изоляция чужих изменений:** Чужие файлы в рабочем дереве не тронуты, не откатаны и не закоммичены. Индексируются только свои изменённые файлы.
9. **Разделение ролей:** для задач по `team-roles` — `check_roles` даёт `ROLES OK`, а в отчёте указано, какая сессия выполняла какую роль. Если работал один агент — в отчёте написано «роли не разделены».
10. **Приёмка только скриптом.** Агент не пишет «готово», «сделано», «все тесты проходят» от себя. Задача выполнена, только если есть запись `RUN-NNN` с `TASK DONE`:
    ```bash
    node scripts/evidence.mjs --label "TASK-NNN verify" -- "node scripts/verify_task.mjs --base <BASE>"          # команда ролей
    node scripts/evidence.mjs --label "TASK-NNN verify" -- "node scripts/verify_task.mjs --base <BASE> --solo"   # один агент
    ```
    В отчёте приводится этот `RUN-NNN`. При `TASK NOT DONE` — строки `✘` дословно и статус «не готово». Любое число тестов без `RUN-NNN` считается непроверенным.
11. **Тесты только через evidence.** Прямой `npm test` завершается с кодом 1 (сторож `require_evidence.mjs`) — это не поломка, а напоминание запускать `node scripts/evidence.mjs -- "npm test"`.

---

## 6. «Что куда писать» (Структура репозитория)

```
<project-root>/
├── PROJECT_RULES.md                # Главный и единственный источник проектных правил
├── GEMINI.md, CLAUDE.md, AGENTS.md # Указатели из 2 строк на PROJECT_RULES.md
├── PROJECT_STATE.md                # Единый источник истины о статусе подсистем и техдолге
├── README.md, .gitignore           # Описание проекта и правила игнорирования git
├── docs/
│   ├── architecture.md             # Архитектура, границы модулей и data flow
│   ├── tasks/                      # Задания и контракты (docs/tasks/TASK-NNN.md)
│   ├── audits/                     # Отчёты аудита (docs/audits/TASK-NNN.md)
│   ├── decisions/                  # Архитектурные решения (ADR)
│   │   ├── README.md               # Порядок ведения ADR
│   │   └── 0000-template.md        # Шаблон нового ADR
│   └── history/                    # История проекта
│       ├── README.md               # Обзор истории и релизов
│       └── incidents.md            # Журнал инцидентов и постмортемов
├── .agents/
│   ├── rules/                      # Always-on правила агента (frontmatter Antigravity)
│   └── skills/                     # Процедурные скиллы и алгоритмы
├── scripts/                        # Скрипты evidence-пайплайна (независимые от стека)
│   ├── check_roles.mjs             # Проверка границ ролей по истории git
│   ├── roles.config.json           # Конфигурация путей и правил ролей
│   ├── require_evidence.mjs        # Сторож прямого запуска тестов
│   ├── verify_task.mjs             # Скрипт приёмки и верификации задачи
│   ├── evidence.config.json        # Конфигурация сьютов тестов, команд и путей
│   ├── evidence.mjs                # Логирование команд в RUN_LOG.md
│   ├── count_tests.mjs             # Строгий счётчик тестов и валидатор шапок
│   ├── capture_evidence.mjs        # Захват свидетельств на коммите Фазы 1
│   ├── mutation_check.mjs          # Мутационный аудит чувствительности тестов
│   └── _evidence_lib.mjs           # Общая библиотека утилит
├── artifacts/
│   └── test-evidence/              # Канонические результаты тестов (<SUITE>_RESULTS.md, RUN_LOG.md)
├── src/                            # Исходный код приложения
└── tests/                          # Тесты приложения
```
