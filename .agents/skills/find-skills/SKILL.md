---
name: find-skills
description: Helps users discover and install agent skills from skills.sh ecosystem when they ask questions like "how do I do X", "find a skill for X", "is there a skill that can...", or express interest in extending capabilities.
---

# Find Skills (`vercel-labs/skills@find-skills`)

Этот навык позволяет находить и устанавливать навыки из открытой экосистемы агентских скиллов ([skills.sh](https://skills.sh/)).

## Когда использовать

Активируй, когда пользователь:
- Спрашивает «найди навык для X» или «есть ли навык для X»
- Спрашивает «как сделать X», где X является типовой задачей со стандартным решением
- Ищет готовые шаблоны или воркфлоу для конкретных технологий (React, Docker, Python, Testing и т.п.)

## Поиск и установка навыков

1. **Поиск через CLI:**
   ```bash
   npx skills find [query]
   ```
2. **Установка глобально:**
   ```bash
   npx skills add <owner/repo@skill> -g -y
   ```
3. **Каталог онлайн:**
   Посетите [https://skills.sh/](https://skills.sh/) для просмотра доступных навыков.
