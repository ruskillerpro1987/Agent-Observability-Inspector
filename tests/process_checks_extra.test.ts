// Проверяет отсечение хвоста после закрывающей двойной/одинарной кавычки в evidenceInners и сохранение {…} в splitTopLevelCommands.
// Не пустышка: при возврате к проверке endsWith('"'/"'") мутации MUT-043/MUT-044 выживали, так как в тестах не было хвоста вида 2>&1 или > log.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { evidenceInners, splitTopLevelCommands } from '../src/analysis/processChecks';

describe('evidenceInners quote tails and block boundaries', () => {
  it('T1: двойные и одинарные кавычки с хвостом после закрывающей кавычки отдают только содержимое кавычек', () => {
    expect(evidenceInners('node scripts/evidence.mjs --label "b" -- "npm run build" 2>&1')).toEqual([
      'npm run build',
    ]);
    expect(evidenceInners("node scripts/evidence.mjs --label 'b' -- 'npm run build' > build.log")).toEqual([
      'npm run build',
    ]);
    expect(evidenceInners('node scripts/evidence.mjs --label "e" -- "echo \\"ok\\"" 2>&1')).toEqual([
      'echo \\"ok\\"',
    ]);
  });

  it('T2: без кавычек команда в блоках {…} и перед «;»/«}» не забирает «}» и находит ветку else', () => {
    expect(evidenceInners('if ($?) {node scripts/evidence.mjs --label b -- npm run build}')).toEqual([
      'npm run build',
    ]);
    expect(
      evidenceInners(
        'if ($a) { node scripts/evidence.mjs --label t -- "npm run typecheck" } else { node scripts/evidence.mjs --label b -- npm run build }',
      ),
    ).toEqual(['npm run typecheck', 'npm run build']);
  });

  it('T3: splitTopLevelCommands не режет по фигурным скобкам, а evidence.mjs внутри кавычек игнорируется', () => {
    expect(splitTopLevelCommands('if (Test-Path $d) { Remove-Item $d }')).toEqual([
      'if (Test-Path $d) { Remove-Item $d }',
    ]);
    expect(
      evidenceInners('Write-Output "if ($?) { node scripts/evidence.mjs --label b -- npm run build }"'),
    ).toEqual([]);
  });
});
