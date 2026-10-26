// Контракт dev-запуска: Tauri должен ждать именно тот порт, на котором стартует Vite.
// Написан верификатором (шаг 2.1-C); агент не имеет права его менять.
// Второй дефект, найденный при реальном запуске: вотчер Vite под Windows падал с EBUSY на
// src-tauri/target/debug/deps/*.dll (его блокирует rustc), beforeDevCommand умирал, окно не создавалось.
// Причина первого: в реальном репозитории devUrl был :5173, а Vite жёстко слушал :1420, и `cargo tauri dev` вечно ждал.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import viteConfig from '../vite.config';
import tauriConf from '../src-tauri/tauri.conf.json';

describe('dev config contract (vite <-> tauri)', () => {
  const server = typeof viteConfig === 'object' && viteConfig !== null && !('then' in viteConfig) ? viteConfig.server : undefined;

  it('V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт)', () => {
    expect(server).toBeDefined();
    expect(typeof server?.port).toBe('number');
    expect(server?.strictPort).toBe(true);
  });

  it('V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost)', () => {
    const url = new URL(tauriConf.build.devUrl);
    expect(url.protocol).toBe('http:');
    expect(['localhost', '127.0.0.1']).toContain(url.hostname);
    expect(url.port).toBe(String(server?.port));
  });

  it('V3: beforeDevCommand запускает Vite через npm run dev', () => {
    expect(tauriConf.build.beforeDevCommand).toBe('npm run dev');
  });

  it('V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl)', () => {
    expect(server?.port).toBe(1420);
    expect(tauriConf.build.devUrl).toBe('http://localhost:1420');
  });

  it('V5: frontendDist и beforeBuildCommand согласованы со сборкой Vite', () => {
    expect(tauriConf.build.frontendDist).toBe('../dist');
    expect(tauriConf.build.beforeBuildCommand).toBe('npm run build');
  });

  it('V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows)', () => {
    const ignored = server?.watch?.ignored;
    const patterns = Array.isArray(ignored) ? ignored : ignored === undefined ? [] : [ignored];
    const asStrings = patterns.filter((p): p is string => typeof p === 'string');
    expect(asStrings.length).toBeGreaterThan(0);
    expect(asStrings.some((p) => p.replace(/\\/g, '/').includes('src-tauri'))).toBe(true);
  });

  it('V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком)', () => {
    const ignored = server?.watch?.ignored;
    const patterns = Array.isArray(ignored) ? ignored : ignored === undefined ? [] : [ignored];
    for (const p of patterns) {
      expect(typeof p).toBe('string');
      expect(p).not.toMatch(/^\*\*\/src\/?\*{0,2}$/);
      expect(p).not.toBe('**');
      expect(p).not.toBe('**/*');
    }
  });
});
