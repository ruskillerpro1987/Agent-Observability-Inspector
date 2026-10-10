#!/usr/bin/env node
// Сторож для npm-скриптов: команда работает только внутри node scripts/evidence.mjs (и capture/mutation).
// package.json: "test": "node scripts/require_evidence.mjs && <реальная команда тестов>"
if (process.env.EVIDENCE_RUN !== '1') {
  console.error('[require_evidence] Запуск в обход журнала запрещён. Используй:\n' +
    '  node scripts/evidence.mjs --label "<пункт>" -- "npm test"\n' +
    'Прогон вне evidence.mjs не попадает в RUN_LOG и не засчитывается verify_task.mjs.');
  process.exit(1);
}
