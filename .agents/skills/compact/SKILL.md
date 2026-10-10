---
name: compact
description: Summarizes and compacts the current conversation session, key findings, architecture decisions, and task progress into an artifact to optimize memory and context usage. Activate when the user types /compact or requests context compaction.
---

# Compact Conversation Context

Этот навык инструктирует агента сжать, обобщить и зафиксировать контекст и решения текущей сессии при исчерпании бюджета контекста.

## Шаги при выполнении `/compact`:

1. **Анализ текущего состояния:**
   - Проанализируй историю диалога, исходные требования пользователя, внесённые изменения в код и результаты тестов.
2. **Создание артефакта `session_summary.md`:**
   - Создай или обнови файл `artifacts/session_summary.md` со следующими разделами:
     - **Core Requirements & Goals** (Ключевые цели задачи)
     - **Key Decisions & Architecture Changes** (Архитектурные решения)
     - **Files Created or Modified** (Созданные и изменённые файлы)
     - **Test Status & Verification** (Пройденные тесты, ссылки RUN-NNN/MUT-NNN)
     - **Current Task Status & Next Steps** (Текущий статус и следующие шаги)
3. **Фиксация:**
   - Выведи краткое подтверждение в чат, что резюме сессии сохранено в `artifacts/session_summary.md`.
