# PROGRESS.md — Реестр спецификации кодовой базы

> Единый реестр подготовки полной спецификации проекта **Agent Observability Inspector**.
> Каждая часть рассчитана строго на одну рабочую сессию (до ~3000 строк кода).

| Часть | Подсистема / Название | Файлов | Строк (LOC) | Статус | Связи и зависимости |
|---|---|:---:|:---:|:---:|---|
| **Part 01** | Backend Core: Storage WAL, Win32 FS & Low-Level Streaming | 22 | 1,614 | [Проверено](parts/part01_backend_core.md) | SQLite WAL, Win32 API, Tokio, HLC, Dedup Ring Buffer |
| **Part 02** | Ingestion Adapter: OpenCode (WAL & JSON Import) | 8 | 2,054 | [Проверено](parts/part02_ingestion_opencode.md) | Storage WAL, Part 01, Tauri IPC, Reference Fixtures |
| **Part 03** | Ingestion Adapter: Antigravity & Protobuf Wire-Format | 7 | 2,626 | [Проверено](parts/part03_antigravity_protobuf.md) | Protobuf decode, Transcript JSONL, Task logs, Part 01 |
| **Part 04** | Ingestion Adapters: Claude Code, Cline, Roo-Code, Cursor | 15 | 2,737 | [Проверено](parts/part04_ingestion_claude_cline_cursor.md) | Claude JSONL, VSCDB SQLite, CoT Synthesizer, Part 01 |
| **Part 05** | Deception Detector: Engine Core & Layers 0–2 (Lexical, AST, Sandbox) | 11 | 1,467 | [Проверено](parts/part05_deception_detector_core_l0_l2.md) | DeceptionCoordinator, Layer0..L2, Part 01 (Domain events) |
| **Part 06** | Deception Detector: Layers 3–6 (Statistical, Semantic, Blind Diff, Canary) | 4 | 1,800 | [Проверено](parts/part06_deception_layers_3_6.md) | Layer3..L6, DeceptionCoordinator (Part 05), Blake3 |
| **Part 07** | Diagnostics & Notifications: Anti-Slop, Swarm Conflict, Tray & WinRT | 17 | 2,004 | [Проверено](parts/part07_diagnostics_notifications.md) | Windows Shell, WinRT Toast, Tray Icon, SHA-256 Perimeters |
| **Part 08** | Backend App: Tauri IPC Commands, Export Subsystem & Capabilities | 15 | 2,149 | [Проверено](parts/part08_backend_app.md) | Tauri v2 IPC, Capabilities ACL, HTML/MD/JSON Exporters |
| **Part 09** | Frontend Foundation: Domain Types, IPC Bridge, Logger & Fixtures | 18 | 2,380 | [Проверено](parts/part09_frontend_foundation.md) | Tauri API invoke/listen, Error Interceptors, Contracts |
| **Part 10** | Frontend State: Zustand Stores, Reducers & Step Contracts | 9 | 1,978 | [Проверено](parts/part10_frontend_state.md) | Part 09 (Domain), Zustand 5.0, Immutability, Dedup buffer |
| **Part 11** | Frontend Hooks: Live Sync, Telemetry, Autoscroll & Windowing | 16 | 2,814 | [Проверено](parts/part11_frontend_hooks.md) | Part 09, 10, RequestAnimationFrame, Tauri Windowing |
| **Part 12** | UI Shell: Session Selector, Multi-Agent Grid & Tiles | 9 | 2,736 | [Проверено](parts/part12_ui_shell_session_grid.md) | Part 10 (Store), Part 11 (Hooks), Lucide icons |
| **Part 13** | UI Stream: Virtual Terminal & Chain-of-Thought (CoT) Viewer | 18 | 2,805 | [Проверено](parts/part13_ui_stream_terminal_cot.md) | @tanstack/react-virtual, ANSI Parser, Entity Highlighting |
| **Part 14** | UI Inspection: Cumulative Diff Viewer, Time-Travel & Telemetry | 20 | 2,586 | [Проверено](parts/part14_ui_inspection_replay.md) | Diff Parser, Scrubber, Context Gauge, Compaction Ledger |
| **Part 15** | UI Deception & Diagnostics: Radar, Layer Drawer & Bottom Panel | 20 | 2,993 | [Проверено](parts/part15_ui_deception_diagnostics.md) | Part 05, 06, Deception Store, SVG Radar, Problems/Logs |
| **Part 16** | UI Audit & Export: Multi-Format Report Generator, Modal & CoT Exporter | 8 | 2,911 | [Проверено](parts/part16_ui_audit_export.md) | SHA-256 Seal, Markdown/HTML/JSON Generator, Blob Export |
| **Part 17** | UI Shell & Popouts: App Root, Detached Popout Windows & Modals | 10 | 1,870 | [Проверено](parts/part17_ui_shell_popouts.md) | Tauri WebviewWindow, AppHeader, ErrorBoundary, Modals |
| **ИТОГО** | **17 сессий спецификации (полное покрытие кодовой базы)** | **227** | **39,445** | **17 / 17 проверено (100.0%)** | **Все подсистемы проекта охвачены и верифицированы** |

---

### Правила прохождения сессий спецификации
1. **Одна сессия = одна часть**: Не объединять части, чтобы не перегружать контекст модели.
2. **Только факты из кода**: Спецификация каждого модуля формируется строго по тексту его исходных файлов и тестов на диске.
3. **Фиксация связей**: Для каждого файла специфицировать контракты DTO, внешние вызовы, используемые структуры данных и возможные ошибки.
4. **Обновление прогресса**: По завершении аудита и исправления спецификации части её статус переводится в `«Проверено»` с указанием ссылки на соответствующий документ спецификации в `spec/parts/`.
