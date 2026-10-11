// Guard: запуск тестов разрешён только через scripts/evidence.mjs.
if (!process.env.EVIDENCE_RUN) {
  console.error('[guard] Запуск тестов без evidence.mjs запрещён (EVIDENCE_RUN не установлен).');
  process.exit(1);
}
