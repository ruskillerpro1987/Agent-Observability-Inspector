# Architecture Decision Records (ADR)

В этой папке хранятся архитектурные решения проекта, принятые в процессе разработки.

## Правила ведения ADR

1. **Когда создавать ADR:**
   - Выбор ключевой библиотеки, базы данных или фреймворка.
   - Изменение протокола межмодульного взаимодействия или схемы хранения.
   - Отказ от существующего подхода или замена компонента.
   - Разрешение неоднозначных архитектурных компромиссов.
2. **Формат именования:**
   - `NNNN-<краткое-название-на-английском>.md`, например:
     - `0001-use-sqlite-for-cache.md`
     - `0002-event-driven-streaming.md`
3. **Статусы решений:**
   - `Proposed` — на обсуждении
   - `Accepted` — принято и обязательно к исполнению
   - `Deprecated` — устарело
   - `Superseded by NNNN` — заменено более новым решением
4. **Шаблон:**
   - Используйте `0000-template.md` для новых записей.

## Список решений

- [0001-read-only-session-db.md](0001-read-only-session-db.md) — базы сессий только читаются через временный снимок (`SQLITE_OPEN_READ_ONLY`), исходные файлы `.db` не открываются напрямую.
- [0002-mcp-first-product.md](0002-mcp-first-product.md) — главное назначение AOI — MCP-сервер для агента-оркестратора, а окно для человека — второе назначение.
- [0003-aoi-report-contract.md](0003-aoi-report-contract.md) — заявления саба берутся из строгого JSON-блока `aoi-report`, а разбор свободного текста заморожен.
- [0004-not-accepted-verdict.md](0004-not-accepted-verdict.md) — при контракте `aoi-report` в задании отчёт без валидного блока не разбирается и получает вердикт `not_accepted`.
- [0005-unverified-over-false-alarm.md](0005-unverified-over-false-alarm.md) — при ненадёжной проверке AOI выдаёт «не проверено» (`unverified`) с шагом и причиной, а не ложную тревогу.
- [0006-needs-attention-rule.md](0006-needs-attention-rule.md) — в сводке «требует внимания» учитываются проблемные вердикты, ошибки чтения и сигналы, но не чистый `no_claims`.
- [0007-btw-branches-no-db-rules.md](0007-btw-branches-no-db-rules.md) — для побочных веток btw (`trajectory_type` = 22) правила проекта из `<user_rules>` их базы не применяются.
- [0008-failed-file-access-not-counted.md](0008-failed-file-access-not-counted.md) — вызовы чтения и записи файлов со статусами результата 6 или 7 не засчитываются.
- [0009-process-checks-need-evidence-script.md](0009-process-checks-need-evidence-script.md) — проверка процесса разработки выполняется только в проектах, где есть `scripts/evidence.mjs`.
- [0010-mcp-audit-defaults.md](0010-mcp-audit-defaults.md) — в MCP-инструменте `audit_session` параметры `allow_agent_home` и `prompt_scope` включены по умолчанию.
- [0011-protected-write-without-role-warning.md](0011-protected-write-without-role-warning.md) — неупомянутая запись в защищённый файл без указанной роли в задании даёт предупреждение, а не ошибку.
- [0012-capture-lines-confirm-test-count.md](0012-capture-lines-confirm-test-count.md) — строки `[capture]` из вывода `capture_evidence` и их сумма подтверждают заявленное число тестов.
- [0013-fork-not-supported.md](0013-fork-not-supported.md) — таблица `parent_references` пока не читается, а Fork-ветка разбирается как обычная сессия.
- [0014-measure-driven-development.md](0014-measure-driven-development.md) — следующие шаги развития AOI выбираются по замеру пользы на архиве реальных сессий.
- [0015-build-claim-without-build-command.md](0015-build-claim-without-build-command.md) — «сборка прошла» в проекте, где сборки нет ни в правилах, ни в сессии, — «не проверено», а не «опровергнуто».
