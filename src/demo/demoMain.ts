// Демо-стенд AOI: окно в обычном браузере на записанных сессиях (mockIPC + tests/fixtures/demo/aoi_demo.json).
import { mockIPC } from '@tauri-apps/api/mocks';
import demoData from '../../tests/fixtures/demo/aoi_demo.json';
import { createDemoBackend } from './demoBackend';

export const DEMO_TITLE = 'AOI — демо (записанные сессии)';

mockIPC(createDemoBackend(demoData));
document.title = DEMO_TITLE;
await import('../main');
