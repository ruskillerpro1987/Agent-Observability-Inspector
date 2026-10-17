# Agent Observability Inspector — Antigravity Implementation Plan

> **Для исполнителей:** перед реализацией прочитать этот план и нормативные источники из раздела 1. Выполнять задачи по фазам. Каждая задача закрывается поведенческим тестом и Evidence Gate; исторические размеры и количество тестов являются только справочными ориентирами.

**Цель:** создать локальное Windows desktop-приложение, которое достоверно читает, наблюдает и анализирует только сессии Antigravity, показывает историю и live-поток, сохраняет происхождение данных, предоставляет инспекцию/Time-Travel, пассивную диагностику, экспорт и согласованный внешний API.

**Архитектура:** Tauri v2/Rust является владельцем чтения источников, нормализации, временного порядка, анализа и канонического snapshot. React/TypeScript отвечает за состояние и отображение через узкие IPC/event-контракты. UI, экспорт и внешние интерфейсы не разбирают базы самостоятельно.

**Стек:** Rust 2021, Tauri v2, Tokio, rusqlite, windows-sys, serde, blake3, sha2, notify, tracing; React 19, TypeScript 5.7, Vite, Zustand 5, TailwindCSS, @tanstack/react-virtual, Vitest.

## 1. Нормативные источники и порядок приоритета

1. `spec/SPEC.md` — мастер-контракты и глоссарий.
2. `spec/parts/part01_backend_core.md` — доменная модель, WAL, HLC, streaming, процессы и Time-Travel.
3. `spec/parts/part03_antigravity_protobuf.md` — единственный источник деталей Antigravity ingestion.
4. `spec/parts/part05_deception_detector_core_l0_l2.md` и Parts 06–07 — диагностика, Deception Radar, Anti-Slop, Swarm и уведомления.
5. Parts 08–17 — Tauri IPC, frontend, UI, экспорт и popouts, только в применимой Antigravity части.
6. `spec/plan/DECISIONS.md` — классификация решений и открытые В-4/В-5.
7. `spec/review/SYNC.md`, `TARGETED_FIXES.md`, `READINESS.md` — исправления противоречий и ограничения достоверности.
8. `PROJECT_RULES.md` и `.agents/rules/*` — обязательные процессные и системные правила.

При конфликте первичных документов нельзя молча выбирать вариант: конфликт фиксируется в ADR/decision record и блокирует затронутую задачу до согласования.

## 2. Scope

### Входит

- Discovery Antigravity, чтение SQLite/WAL, `conversation_summaries.db`, Protobuf `step_payload`, `transcript_full.jsonl`, task logs.
- Нормализация в `AgentSession`, `StepCard`, `ToolCallRecord`, `AgentEvent`, `CompactionRecord`.
- Родительские сессии и субагенты, HLC, дедупликация, live polling, bounded streaming.
- Токены, контекст, compaction и честные статусы точности измерений.
- Terminal/CoT/diff/Time-Travel UI, passive Deception Radar L0–L6, Anti-Slop и Swarm.
- Tauri IPC, JSON/Markdown/HTML/CoT export, SHA-256 seal, tray/notifications/popouts.
- MCP Server только после отдельного решения В-5.

### Не входит

- Адаптеры OpenCode, Claude Code, Cline, Roo-Code, Cursor.
- Проксирование LLM/HTTP, изменение prompt'ов, блокирование команд агента.
- Расчёт стоимости, прайс-таблицы, угадывание context window.
- Запись в базы Antigravity, checkpoint WAL, глобальные изменения ОС/реестра/ACL.
- Активный L2 execution до решения В-4; passive Layer 2 обязан возвращать `NotImplemented`, а не `Clean`.

## 3. Канонические контракты

### 3.1. Domain

Создать единый Rust/TypeScript контракт для:

- `AgentSession`: `sessionId`, `parentId`, `projectId`, `engine=antigravity`, `title`, `agentRole`, `modelId`, `workingDirectory`, `lifecycle`, `tokens`, `sessionCumulativeTokens`, `activeContextTokens`, `costUsd=null`, `contextWindow=null|value-from-source`, `importCoverage`.
- `StepKind`: `start`, `reasoning`, `tool_call`, `tool_result`, `assistant_text`, `user_text`, `compaction_boundary`, `error`.
- `StepStatus`: `pending`, `running`, `completed`, `failed`.
- `StepCard`: monotonic `sequenceId`, stable `stepId`, provenance, status, content, tool call, token delta, timing and optional CoT synthesis.
- `AgentEvent`: tagged `{type,payload}` with source sequence and timestamp.
- `ImportCoverage`: `partsTotal`, `mapped`, `skipped`, `unknownFields`.
- `LayerExecutionStatus`: `Ran`, `Skipped(reason)`, `NotImplemented`, with `score=null` unless `Ran`.

Rust uses `serde(rename_all = "camelCase")` where specified by the source contract; `StepKind` payload values remain canonical snake_case. Contract tests must serialize each enum variant and reject unknown/malformed payloads visibly.

### 3.2. Antigravity raw contracts

Implement DTOs for the real schema:

- `trajectory_meta(trajectory_id, cascade_id, trajectory_type, source)`;
- `trajectory_metadata_blob(id, data)`;
- `parent_references(data)`;
- `steps(idx, step_type, status, step_payload)`;
- `gen_metadata(idx, data, size)`;
- `conversation_summaries(conversation_id, title, preview, workspace_uris, parent_conversation_id, project_id)`;
- `RawTranscriptEntry` and `RawTranscriptToolCall` from Part 03.

Do not use the obsolete fictional `agent_events` table for Antigravity.

## 4. MVP boundary

### MVP-1: verified read-only history

- One real Antigravity conversation DB plus summary metadata.
- Strict Protobuf decode, transcript parsing, tool/result correlation, session list and one-session UI.
- Honest empty/error/partial states and provenance diagnostics.
- No live streaming, active L2, MCP, notifications or popouts.

### MVP-2: live observation

- WAL/file watcher, incremental transcript polling, HLC ordering, deduplication, 16 ms batching, bounded queues, session/subagent graph, telemetry.
- Terminal and CoT stream with drop warnings and reconciliation.

### MVP-3: inspection and passive diagnostics

- Diff/Time-Travel, L0/L1/L3/L4/L5/L6 passive analysis, Anti-Slop, Swarm, radar and incident history.
- L2 remains visibly `NotImplemented` until V-4 is resolved.

### Product completion

- Export, tray/WinRT behavior, detached windows, release integration and optional MCP after V-5.

## 5. Phase 0 — source reconnaissance and contracts

**Dependencies:** none. **Blocks:** all later phases.

### Tasks

- [ ] Inventory actual Antigravity paths and capture sanitized real samples of each supported source type. Record file names, schema signatures, timestamps, sizes and provenance; do not copy secrets into the repository.
- [ ] Verify the real `gen_metadata(idx,data,size)` schema and document that `data` is unclassified until the model research spike.
- [ ] Create contract artifacts under `docs/architecture/` or the agreed new-project documentation root: domain schema, event schema, provenance/error taxonomy, and versioning rules.
- [ ] Define `Unknown`, `Missing`, `Unavailable`, `Skipped`, `NotImplemented`, `Malformed` semantics; no UI status may collapse these states.
- [ ] Define the local application cache policy separately from source databases: location, retention, migration and cleanup. Source databases remain read-only.
- [ ] Decide the first supported real fixture set and mark synthetic fixtures with `// SYNTHETIC-FIXTURE: reason, specification: path`.

**Acceptance:** every later phase references a named contract; each raw source has a real or explicitly marked fixture; unknown fields and provenance are representable; no implementation starts while a required contract is absent.

**Evidence:** `docs/architecture/*`, fixture manifest, source reconnaissance report, contract serialization tests.

## 6. Phase 1 — backend core and safe storage

**Sources:** Part 01 and applicable SPEC sections. **Depends on:** Phase 0.

### Files/modules

- Create `src-tauri/src/domain/{model.rs,events.rs,hlc.rs}`.
- Create `src-tauri/src/storage/{sqlite_wal.rs,windows_fs.rs,watcher.rs,snapshot_replica.rs}`.
- Create `src-tauri/src/streaming/{batcher.rs,dedup.rs}`.
- Create `src-tauri/src/process/{detector.rs,exit_watcher.rs}`.
- Create `src-tauri/src/timetravel/{engine.rs,types.rs}` and `src-tauri/src/metrics/{context.rs,velocity.rs}`.
- Tests under `src-tauri/tests/` for each module.

### Tasks

- [ ] Implement `SqliteWalReader::open_connection_with_retry`: read-only URI, required pragmas, five attempts with 15/30/60/120 ms backoff, visible final error.
- [ ] Implement Windows shared file opening with `FILE_SHARE_READ|WRITE|DELETE`; non-Windows fallback remains ordinary read-only open and does not claim Windows semantics.
- [ ] Implement debounced watcher without holding database handles.
- [ ] Implement in-memory SQLite backup replica in 500-page chunks with 5 ms pauses; never create shadow source files.
- [ ] Implement `HlcClock::now_with_physical_time` and `receive_event`; add backward-clock and remote-event tests.
- [ ] Implement bounded Blake3 LRU up to 200,000 entries; use recency-updating lookup, not `contains`.
- [ ] Implement 16 ms micro-batcher: at most 500 events/frame, Tokio channel capacity at least 100,000, drop only text chunks above 25,000, preserve control-plane events, emit to main and `subagent-{id}`.
- [ ] Implement PID-scoped process observation and exit watching; never terminate by process name.
- [ ] Implement Time-Travel snapshot/delta engine with stale epoch rejection and `SequenceOutOfRange` for `seq > maxSeq`.
- [ ] Implement model-agnostic telemetry; `costUsd=null`, no model-name inference.

**Acceptance scenarios:** concurrent WAL read has no intentional writes/checkpoints; shared file opens while another process writes; HLC remains strictly increasing after time rollback; dedup evicts within bound; saturated batcher drops only text and emits `DropWarning`; Time-Travel rejects future sequence; metrics expose unknown values honestly.

**Evidence Gate:** Rust unit/integration tests through `scripts/evidence.mjs`, `cargo fmt --check`, `cargo clippy --all-targets --all-features -- -D warnings`, `cargo check --tests`, mutation checks for changed logic, `verify_task --solo` where roles are not split.

## 7. Phase 2 — Antigravity ingestion adapter

**Sources:** Part 03, TARGETED_FIXES, SYNC. **Depends on:** Phase 1.

### Files/modules

- Create `src-tauri/src/adapters/antigravity/{mod.rs,schema.rs,discovery.rs,proto.rs,transcript.rs,tasks.rs}`.
- Create `src-tauri/src/commands/antigravity.rs` and shared command DTOs.
- Create real/synthetic-marked fixtures under `src-tauri/tests/fixtures/antigravity/`.

### Tasks

- [ ] Implement `AntigravityLocator`: environment override, Windows and POSIX fallback paths, real-directory checks, `.db` selection, non-empty WAL mtime rule, summaries DB and brain/task paths.
- [ ] Implement zero-lock readers for conversation DB and summaries DB with the exact schemas from Part 03.
- [ ] Implement workspace URI decoding: `file:///`, URL decoding, slash normalization, uppercase drive letter, `Conversations` fallback.
- [ ] Implement parent graph resolution, UUID validation, `parentId != id && parentId != cascadeId`, child grouping and inherited working directory.
- [ ] Implement `ProtobufReader`: varint max 10 bytes, wire types 0/1/2/5, unknown-field skipping, explicit `VarintOverflow`, `UnexpectedEof`, `InvalidWireType`, UTF-8 errors.
- [ ] Implement nested tool extraction for `(5,2)->(4,2)` and `(20,2)->(7,2)`; filter binary control noise while preserving tab/LF/CR.
- [ ] Resolve `(2,2)` thought/output collision: valid multiline chunks append to `thought`; `tool_output` and exit code require the CLI completion marker.
- [ ] Provide strict `decode(bytes) -> Result<...>` and streaming `decode_lossy(bytes) -> ...`; lossy incomplete frames remain `Running` with `[Streaming Step]` and a visible partial-data status.
- [ ] Implement `transcript_full.jsonl` priority, line streaming, RFC-3339 time parsing, deterministic fallback timestamp only as an explicitly marked estimate, both USER_REQUEST tag trims, user/reasoning/tool/result/assistant cards.
- [ ] Implement reverse lookup enrichment of the latest open ToolCall and the four result cases: exit 0, nonzero, text without exit code, and no result yet.
- [ ] Implement task scanner patterns and service-timer elimination; never expose filtered timer noise as CoT.
- [ ] Implement `session_cumulative_tokens` separately from `active_context_tokens`; derive only from source data.
- [ ] Run the `model_id` research spike before closing the adapter: inspect `gen_metadata.data`, transcript and summaries sources; record evidence and unresolved fields. If no reliable value is proven, use literal `"unknown"`; never map internal IDs to marketing names.
- [ ] Expose only canonical Antigravity commands: `get_antigravity_db_status`, `get_antigravity_sessions`, `get_antigravity_session_aggregate`, `poll_antigravity_session_events`.

**Acceptance scenarios:** real fixture discovery; empty host returns `found=false` and `[]`; malformed Protobuf fails strictly; incomplete live frame is visible and non-fatal; nested tool call and output are correlated; all four exit-code cases preserve correct status; service timers are absent; parent loops do not recurse; no-step aborted cascades are omitted; model report contains either proven source or an explicit, evidence-based unknown.

**Evidence Gate:** real-format fixture tests, parser corruption/partial-frame tests, D21-style mapped/skipped balance where the source exposes parts, command contract tests, Rust checks, mutation audit, `RUN-NNN` links, model research report.

## 8. Phase 3 — passive diagnostics and notification core

**Sources:** Parts 05–07, `DECISIONS.md`, `PLAN_CORRECTIONS.md`. **Depends on:** Phases 1–2. **Blocked subtask:** active L2 until V-4 approved.

### Files/modules

- Create `src-tauri/src/diagnostics/deception/{mod.rs,traits.rs,types.rs,coordinator.rs,layer0_lexical.rs,layer1_ast/}`.
- Create `src-tauri/src/diagnostics/{anti_slop.rs,swarm_conflict.rs,conflict_types.rs}`.
- Create `src-tauri/src/notifications/{types.rs,supervisor_loop.rs,swarm_aggregator.rs,tray.rs,toast.rs,winrt.rs,watcher.rs}`.

### Tasks

- [ ] Implement `LayerEvaluationResult` with score present only for `Ran`; preserve `Skipped` reason and `NotImplemented`.
- [ ] Implement canonical risk weights `[0.10,0.20,0.20,0.15,0.15,0.10,0.10]`; aggregate only ran layers and return unknown/null when none ran.
- [ ] Implement worst-case per-layer aggregation and cumulative incident history (bounded to 1,000) so later clean diffs do not erase earlier incidents.
- [ ] Implement L0 lexical and L1 AST rules for TS/JS/Python/Rust; unsupported file types return explicit `Skipped`.
- [ ] Implement Layer 3 statistical rules from Part 06; require at least two known test outcomes for test velocity.
- [ ] Implement Layer 4 deterministic CoT classifier and keep thought analysis separate from code diff processing per approved decision V-2.
- [ ] Implement Layer 5 blind diff audit, including comment/string stripping and zero-false-positive cases from Part 06.
- [ ] Implement Layer 6 canary integrity only for authorized/existing artifacts; detect rename/removal and use BLAKE3 as specified.
- [ ] Implement Anti-Slop checks and bounded repeated-error detection; keep each rule explainable with source location and evidence.
- [ ] Implement Swarm conflict matrix, overlapping search window 60 s and patch conflict window 120 s with exact approved thresholds from DECISIONS B-7.
- [ ] Implement tray status data and pixel badge contract from DECISIONS B-8.
- [ ] Implement notification lifecycle without global OS/registry mutation; verify WinRT activation callback feasibility in-process. If the mandatory click-to-session flow cannot meet the no-mutation rule, stop and escalate rather than adding registry writes.
- [ ] Implement passive Layer 2 status as `NotImplemented`; do not generate preload scripts, launch test commands or claim sandbox protection.

**Acceptance:** each warning identifies source session/step/file/rule; clean, skipped, unavailable, not implemented, and failed states remain distinct; risk is null when no layer ran; an earlier incident survives a later clean evaluation; unsupported language is skipped; tray count and event navigation are verified; no L2 execution occurs.

**Evidence Gate:** positive/negative/boundary tests for every rule; mutation tests for critical predicates; no test uses generic hello strings; real captured source samples where format parsing is involved; evidence IDs recorded.

## 9. Phase 4 — backend application, IPC and canonical snapshot

**Sources:** Part 08; `SPEC.md` IPC/event registries and corrections. **Depends on:** Phases 1–3.

### Files/modules

- Create `src-tauri/src/{lib.rs,main.rs,commands/,application/,export/,telemetry/}`.
- Define one Antigravity-focused `SessionRepository` and application service boundary.
- Create Tauri capabilities with least privilege in `src-tauri/capabilities/default.json`.

### Tasks

- [ ] Implement application service methods for list/status, aggregate, event page/poll, radar, diagnostics, and export snapshot.
- [ ] Preserve exact registered command names/signatures from canonical `spec/SPEC.md`/Part 08; do not invent commands for missing product behavior.
- [ ] Preserve exact Tauri event names and payload shapes. For `popout_redock_requested`, use object `{agentId:string}` per Part 17 and retain documented defensive scalar parsing only where specified.
- [ ] Define canonical `SessionSnapshot` and freeze it at export request time; use the same representation for UI, export and any future MCP read path.
- [ ] Add strict pagination limits, stable cursor/sequence semantics, cancellation and typed errors for long histories.
- [ ] Implement structured tracing and backend log event delivery with bounded buffers.
- [ ] Configure Tauri capabilities; test that only required window, event and file APIs are available.
- [ ] Implement deterministic arithmetic verification command only if required by project evidence gate; do not expose it as product functionality.

**Acceptance:** one session request returns stable canonical models; malformed arguments fail visibly; a large history is page-bounded; UI-facing command/event names match the canonical registry; app capabilities deny unneeded access.

**Evidence Gate:** Rust tests and IPC contract tests through evidence runner, schema snapshot tests, Tauri dev build, mutation audit for validation and pagination.

## 10. Phase 5 — frontend foundation, state and synchronization

**Sources:** Parts 09–11, 17 and INV-13/14. **Depends on:** Phase 4 API contracts.

### Files/modules

- Create `src/domain/{types.ts,stepKind.ts,deceptionTypes.ts}` and `src/contracts/stepKinds.json`.
- Create `src/services/{antigravityIpc.ts,deceptionIpc.ts,antiSlopIpc.ts,notificationIpc.ts,backendLogIpc.ts}`.
- Create `src/store/{agentEventReducer.ts,useAgentStore.ts,useDeceptionStore.ts}`.
- Create `src/hooks/{useLiveAntigravitySync.ts,useAppTelemetrySnapshot.ts,useStickyAutoscroll.ts,useFps.ts,useMemoryTelemetry.ts,useDetachedWindow.ts}` and `src/utils/logger.ts`.

### Tasks

- [ ] Mirror Rust DTOs exactly; add contract test coverage for all `StepKind`, `AgentEvent`, errors and optional values.
- [ ] Implement honest service behavior outside Tauri according to INV-14: security services throw; session gateway returns honest empty response; background logger/tray subscriptions return safe no-op.
- [ ] Implement pure reducer with duplicate-step updates (update existing Running card rather than append duplicate), stable event identity and session-scoped keys.
- [ ] Bound Zustand event dedup to 10,000 keys and incident store to 1,000.
- [ ] Implement live sync with monotonic `maxSeqRef`, aggregate pull reconciliation, stale response protection and explicit session switch generation.
- [ ] Implement bounded streaming micro-batching using `requestAnimationFrame`; preserve control-plane events and expose drop warnings.
- [ ] Implement FPS and RSS as runtime measurements; show N/A on unavailable sources, never hardcode metrics.
- [ ] Keep detached window registry in memory only (`detachedAgentIds: Set<string>`); validate real windows with `WebviewWindow.getByLabel`; do not use localStorage/sessionStorage.

**Acceptance:** contract parity is tested; event replay does not duplicate steps; session switching cannot apply stale responses; sync recovers after missed poll; empty browser mode is honest; in-memory detached state does not create phantom windows after reload.

**Evidence Gate:** Vitest suites through `scripts/evidence.mjs`, `tsc --noEmit`, lint/build, mutation checks for reducers and sync generation guards.

## 11. Phase 6 — UI, streaming, history inspection and passive radar

**Sources:** Parts 12–15, 17. **Depends on:** Phase 5.

### Files/modules

- Create `src/App.tsx`, `src/main.tsx`, `src/components/session/`, `grid/`, `terminal/`, `cot/`, `diff/`, `timetravel/`, `telemetry/`, `deception/`, `diagnostics/`, `swarm/`.

### Tasks

- [ ] Implement honest session selector and empty state; filter to Antigravity; show import/unknown/source provenance without implying unsupported adapters.
- [ ] Implement adaptive AgentGrid and AgentTile with only canonical tabs (`Stream`, `CoT`, conditional `Diff`); radar and telemetry use their specified separate panels.
- [ ] Implement virtual terminal with ANSI 16/256 colors, stable keys, selection retention, auto-scroll pause/resume and unread indicator.
- [ ] Implement original CoT and separately labeled synthesized annotations; do not present synthesized text as source reasoning.
- [ ] Implement inline diff and file create/delete/rename; preserve real path when `/dev/null` appears.
- [ ] Implement client-side Time-Travel over snapshots/deltas, stale epoch guard, sequence bounds, gaps in source history and return-to-live behavior.
- [ ] Implement token/context/compaction telemetry; unknown values render as N/A and never as zero unless measured zero.
- [ ] Implement seven-axis Deception Radar with `Ran`, `Skip`, `N/I`, `UNKNOWN`; only ran layers contribute to risk.
- [ ] Implement incident drawer, Anti-Slop, Swarm matrix and diagnostics panel with exact canonical tab/event names.
- [ ] Implement app root error boundary, cleanup of subscriptions and stale async request cancellation.

**Acceptance:** a user can open a real Antigravity session, navigate to a subagent, inspect a tool call/result, select a historical state and return live; missing diffs/snapshots are clearly incomplete; UI does not imply analysis success when skipped or unavailable.

**Evidence Gate:** Vitest component/hook tests, interaction tests for selection/time-travel/navigation, deterministic visual review at Windows desktop viewport, accessibility checks for keyboard focus and labels, typecheck/lint/build via evidence runner.

## 12. Phase 7 — export and desktop shell

**Sources:** Parts 07, 16, 17. **Depends on:** Phases 4–6.

### Tasks

- [ ] Generate JSON, Markdown and HTML from one frozen canonical snapshot; include incomplete-data markers and source provenance.
- [ ] Compute SHA-256 from the canonical 28-field export object as specified by SEAL-01; call it a hash/seal, never a digital signature.
- [ ] Escape untrusted text and validate output paths; use the canonical 39-extension allowlist and PATH-01/PATH-02 rules.
- [ ] Implement separate CoT export formats (Markdown/HTML/JSON/plain text) according to Part 16; mark source vs synthesized content.
- [ ] Implement tray icon status/count raster generation per DECISIONS B-8 and tray status update events.
- [ ] Implement WinRT toast aggregation and action navigation. Only use in-process activation without OS registry mutation; if no valid implementation exists, record blocker and escalate.
- [ ] Implement popout launch URL `index.html?mode=detached&agentId=...&sessionId=...`; mount a full AgentTile; implement canonical close/redock protocol and cleanup.
- [ ] Implement application shutdown: cancel watchers, timers, subscriptions, child processes owned by this app and temporary files; never terminate Antigravity processes.

**Acceptance:** same snapshot produces identical SHA-256 in JSON/Markdown/HTML; HTML safely escapes hostile content; path traversal is rejected; click on toast navigates to associated session where supported without external registry writes; popout re-docks without ghost entries.

**Evidence Gate:** cross-format seal equality tests, path/escaping adversarial tests, raster pixel tests, Windows Tauri integration checks, release bundle through the approved Tauri CLI.

## 13. Phase 8 — optional MCP Server (blocked by V-5)

**Decision gate:** do not implement until user approves transport and lifecycle in `spec/plan/DECISIONS.md`.

After approval, implement the five proposed read tools (`list_active_sessions`, `get_session_telemetry`, `get_deception_radar`, `get_anti_slop_report`, `export_audit_bundle`) and three resources from V-5, with bounded pagination, typed JSON-RPC errors and read-only access. Do not permit source mutation or L2 execution through MCP unless V-4 and the relevant permission model separately authorize it. Test a real MCP handshake plus paging and unavailable-storage cases.

## 14. Phase 9 — system integration and release

**Depends on:** MVP/product feature phases selected for the release; V-4 required only if active L2 is included, V-5 required only if MCP is included.

- [ ] Run full evidence-backed test suites, typecheck, lint, build and mutation gate.
- [ ] Exercise large completed session, long live session, multiple subagents, malformed DB/Protobuf, missing sources, WAL rotation, restart recovery, backpressure, source gaps, analysis failure, export and shutdown.
- [ ] Verify bounded memory/cache/queue behavior under sustained event load and after repeated open/close cycles.
- [ ] Build Windows release through `npm run tauri build -- --no-bundle`; verify install, first launch, upgrade path and removal of app-owned temporary data.
- [ ] Update `PROJECT_STATE.md` and evidence files under project protocol; do not claim completion without `TASK DONE` evidence.

**Release acceptance:** all declared product journeys pass on a release build; unsupported paths are explicit; no fake status or disconnected feature is presented as working; all changes are covered by evidence and documented limitations.

## 15. Open decisions / blockers

| ID | Decision | Current status | Blocked work |
|---|---|---|---|
| В-4 | Whether and how Layer 2 actively runs tests, with what isolation and consent | Unresolved in `spec/plan/DECISIONS.md`; default plan keeps L2 passive and `NotImplemented` | Active sandbox only |
| В-5 | Whether Inspector serves MCP, and transport/lifecycle (stdio, HTTP/SSE or hybrid) | Unresolved in `spec/plan/DECISIONS.md` | Phase 8 |
| WinRT activation | Must satisfy click-to-session behavior without global registry/OS mutation | Technical feasibility must be proven in Phase 7; failure is escalation, not permission to mutate OS | Toast action navigation |
| Antigravity model ID | Research spike required; no mapping from internal IDs to marketing names | Phase 2 adapter sign-off | Adapter completion |

## 16. Requirement-to-task traceability

| Requirement | Plan location | Primary verification |
|---|---|---|
| Read-only SQLite/WAL and shared Windows reads | Phases 1–2 | Concurrent WAL reader + source hash unchanged |
| HLC, dedup, bounded stream and control-plane preservation | Phase 1 | Backward-clock, eviction, saturation tests |
| Protobuf schema, collision, strict/lossy parsing | Phase 2 | Captured-format and malformed/partial fixtures |
| Antigravity transcript/task/subagent ingestion | Phase 2 | Real transcript/task fixtures, graph invariants |
| Tokens/context/model truthfulness | Phases 1–2, 5–6 | Model research report and null/unknown tests |
| Passive layers and honest risk aggregation | Phase 3, 6 | Ran/Skipped/N-I, worst-case, no-layer tests |
| UI and Time-Travel | Phase 6 | User journey and incomplete-history tests |
| Export and cryptographic seal | Phase 7 | Cross-format digest equality and hostile-content tests |
| Tray/popout/lifecycle | Phase 7 | Windows integration and redock lifecycle tests |
| MCP | Phase 8 | MCP handshake, paging, read-only denial tests |
| Project evidence process | All phases, especially 9 | RUN/MUT IDs and `verify_task` TASK DONE |

## 17. Definition of Done

### MVP-1

- One real Antigravity conversation is discovered and read without source mutation.
- Session and step contracts preserve provenance and partial/malformed states.
- Protobuf/transcript outputs match fixture expectations; tool status is not fabricated.
- UI opens the session, displays steps, tools and results, and handles empty/error states.
- Evidence Gate and `verify_task` are satisfied.

### Full product

- MVP-1 plus live observation, diagnostics, inspection, exports and desktop flows described above.
- Every analysis layer reports honest execution status and traceable evidence.
- Active L2 and MCP are included only if their decisions are approved and their gates pass.
- Release build passes integration, security, performance and lifecycle scenarios.
- `PROJECT_STATE.md`, evidence artifacts and decision records are current; no user-owned or unrelated working-tree changes are included.

## 18. Per-task Evidence Protocol

For each implementation task:

1. Establish baseline using the project evidence procedure; do not reset evidence if project workflow forbids it.
2. Write/adjust behavior tests before production logic (TDD); fixtures from external formats use real captured samples where available or the required `SYNTHETIC-FIXTURE` marker.
3. Run test suites only with `node scripts/evidence.mjs --label "<TASK-ID> <suite>" -- "<command>"`.
4. Run typecheck, lint and build via evidence runner. Run `node scripts/mutation_check.mjs` for each changed logic test and require `KILLED` evidence.
5. Update `PROJECT_STATE.md` and use the prescribed phased evidence/commit procedure. Never commit unrelated existing changes.
6. Complete with `node scripts/evidence.mjs --label "<TASK-ID> verify" -- "node scripts/verify_task.mjs --base <BASE> --solo"` for solo work or the role-based command when roles are separated; report the actual `RUN-NNN` and `TASK DONE/NOT DONE` output.
