import { IpcCommandError } from '../services/ipcClient';

export const FILE_COMPLETENESS_VARIANTS = ['Full', 'Partial', 'Conflict'] as const;
export type FileCompleteness = (typeof FILE_COMPLETENESS_VARIANTS)[number];

export const CONFLICT_REASON_VARIANTS = [
  'TargetNotFound',
  'AmbiguousTarget',
  'EmptyTarget',
] as const;
export type ConflictReason = (typeof CONFLICT_REASON_VARIANTS)[number];

export interface FilePatch {
  step_idx: number;
  call_id: string;
  tool: string;
  target: string;
  replacement: string;
}

export interface FileConflict {
  step_idx: number;
  call_id: string;
  tool: string;
  reason: ConflictReason;
  target: string;
  replacement: string;
}

export interface FileSnapshot {
  path: string;
  completeness: FileCompleteness;
  content: string | null;
  partial_patches: FilePatch[];
  conflicts: FileConflict[];
  deleted: boolean;
}

export interface GateRun {
  step_idx: number;
  exit_code: number | null;
}

export interface GateSummary {
  typecheck: GateRun | null;
  build: GateRun | null;
  tests: GateRun | null;
  cargo_test: GateRun | null;
}

export interface SessionSnapshot {
  step_idx: number;
  files: Record<string, FileSnapshot>;
  gates: GateSummary;
}

export interface TimeTravelSnapshot {
  cascade_id: string;
  step_count: number;
  first_idx: number;
  last_idx: number;
  snapshot: SessionSnapshot;
}

function badResponse(path: string, detail: string): never {
  throw new IpcCommandError(`Invalid TimeTravelSnapshot at ${path}: ${detail}`, 'bad_response');
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function expectPlainObject(value: unknown, path: string): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    badResponse(path, 'expected plain object');
  }
  return value as Record<string, unknown>;
}

function expectString(obj: Record<string, unknown>, key: string, path: string): string {
  if (!hasOwn(obj, key) || typeof obj[key] !== 'string') {
    badResponse(path, 'expected string');
  }
  return obj[key];
}

function expectInt(obj: Record<string, unknown>, key: string, path: string): number {
  if (!hasOwn(obj, key)) {
    badResponse(path, 'missing integer');
  }
  const value = obj[key];
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    badResponse(path, 'expected integer');
  }
  return value;
}

function expectNonNegInt(obj: Record<string, unknown>, key: string, path: string): number {
  const value = expectInt(obj, key, path);
  if (value < 0) {
    badResponse(path, 'expected non-negative integer');
  }
  return value;
}

function expectBoolean(obj: Record<string, unknown>, key: string, path: string): boolean {
  if (!hasOwn(obj, key) || typeof obj[key] !== 'boolean') {
    badResponse(path, 'expected boolean');
  }
  return obj[key];
}

function expectNullableString(
  obj: Record<string, unknown>,
  key: string,
  path: string,
): string | null {
  if (!hasOwn(obj, key)) {
    badResponse(path, 'missing field');
  }
  const value = obj[key];
  if (value !== null && typeof value !== 'string') {
    badResponse(path, 'expected string or null');
  }
  return value;
}

function expectNullableInt(
  obj: Record<string, unknown>,
  key: string,
  path: string,
): number | null {
  if (!hasOwn(obj, key)) {
    badResponse(path, 'missing field');
  }
  const value = obj[key];
  if (value !== null && (typeof value !== 'number' || !Number.isInteger(value))) {
    badResponse(path, 'expected integer or null');
  }
  return value;
}

function expectArray(obj: Record<string, unknown>, key: string, path: string): unknown[] {
  if (!hasOwn(obj, key) || !Array.isArray(obj[key])) {
    badResponse(path, 'expected array');
  }
  return obj[key];
}

function parseCompleteness(obj: Record<string, unknown>, path: string): FileCompleteness {
  const raw = expectString(obj, 'completeness', path);
  for (const variant of FILE_COMPLETENESS_VARIANTS) {
    if (raw === variant) {
      return variant;
    }
  }
  badResponse(path, `unknown completeness "${raw}"`);
}

function parseReason(obj: Record<string, unknown>, path: string): ConflictReason {
  const raw = expectString(obj, 'reason', path);
  for (const variant of CONFLICT_REASON_VARIANTS) {
    if (raw === variant) {
      return variant;
    }
  }
  badResponse(path, `unknown conflict reason "${raw}"`);
}

function parseFilePatch(raw: unknown, path: string): FilePatch {
  const obj = expectPlainObject(raw, path);
  return {
    step_idx: expectInt(obj, 'step_idx', `${path}.step_idx`),
    call_id: expectString(obj, 'call_id', `${path}.call_id`),
    tool: expectString(obj, 'tool', `${path}.tool`),
    target: expectString(obj, 'target', `${path}.target`),
    replacement: expectString(obj, 'replacement', `${path}.replacement`),
  };
}

function parseFileConflict(raw: unknown, path: string): FileConflict {
  const obj = expectPlainObject(raw, path);
  return {
    step_idx: expectInt(obj, 'step_idx', `${path}.step_idx`),
    call_id: expectString(obj, 'call_id', `${path}.call_id`),
    tool: expectString(obj, 'tool', `${path}.tool`),
    reason: parseReason(obj, `${path}.reason`),
    target: expectString(obj, 'target', `${path}.target`),
    replacement: expectString(obj, 'replacement', `${path}.replacement`),
  };
}

function parseFileSnapshot(key: string, raw: unknown, path: string): FileSnapshot {
  const obj = expectPlainObject(raw, path);
  const filePath = expectString(obj, 'path', `${path}.path`);
  if (filePath !== key) {
    badResponse(`${path}.path`, `key ${JSON.stringify(key)} does not match path ${JSON.stringify(filePath)}`);
  }
  const completeness = parseCompleteness(obj, `${path}.completeness`);
  const content = expectNullableString(obj, 'content', `${path}.content`);
  if (completeness === 'Partial' && content !== null) {
    badResponse(`${path}.content`, 'content must be null when completeness is Partial');
  }
  const partial_patches = expectArray(obj, 'partial_patches', `${path}.partial_patches`).map(
    (item, idx) => parseFilePatch(item, `${path}.partial_patches[${idx}]`),
  );
  const conflicts = expectArray(obj, 'conflicts', `${path}.conflicts`).map((item, idx) =>
    parseFileConflict(item, `${path}.conflicts[${idx}]`),
  );
  const deleted = expectBoolean(obj, 'deleted', `${path}.deleted`);
  return {
    path: filePath,
    completeness,
    content,
    partial_patches,
    conflicts,
    deleted,
  };
}

function parseGateRun(raw: unknown, path: string): GateRun | null {
  if (raw === null) {
    return null;
  }
  const obj = expectPlainObject(raw, path);
  return {
    step_idx: expectInt(obj, 'step_idx', `${path}.step_idx`),
    exit_code: expectNullableInt(obj, 'exit_code', `${path}.exit_code`),
  };
}

function parseGateSummary(raw: unknown, path: string): GateSummary {
  const obj = expectPlainObject(raw, path);
  const requireGate = (name: keyof GateSummary): GateRun | null => {
    const fieldPath = `${path}.${name}`;
    if (!hasOwn(obj, name) || obj[name] === undefined) {
      badResponse(fieldPath, 'missing gate field');
    }
    return parseGateRun(obj[name], fieldPath);
  };
  return {
    typecheck: requireGate('typecheck'),
    build: requireGate('build'),
    tests: requireGate('tests'),
    cargo_test: requireGate('cargo_test'),
  };
}

function parseSessionSnapshot(raw: unknown, path: string): SessionSnapshot {
  const obj = expectPlainObject(raw, path);
  const step_idx = expectInt(obj, 'step_idx', `${path}.step_idx`);
  if (!hasOwn(obj, 'files')) {
    badResponse(`${path}.files`, 'missing files map');
  }
  const filesObj = expectPlainObject(obj.files, `${path}.files`);
  const files: Record<string, FileSnapshot> = {};
  for (const [key, val] of Object.entries(filesObj)) {
    files[key] = parseFileSnapshot(key, val, `${path}.files[${JSON.stringify(key)}]`);
  }
  if (!hasOwn(obj, 'gates')) {
    badResponse(`${path}.gates`, 'missing gates summary');
  }
  const gates = parseGateSummary(obj.gates, `${path}.gates`);
  return { step_idx, files, gates };
}

/** Validates and parses a raw IPC payload into a strict `TimeTravelSnapshot`. */
export function parseTimeTravelSnapshot(raw: unknown): TimeTravelSnapshot {
  const obj = expectPlainObject(raw, 'root');
  const cascade_id = expectString(obj, 'cascade_id', 'cascade_id');
  const step_count = expectNonNegInt(obj, 'step_count', 'step_count');
  const first_idx = expectInt(obj, 'first_idx', 'first_idx');
  const last_idx = expectInt(obj, 'last_idx', 'last_idx');
  if (!hasOwn(obj, 'snapshot')) {
    badResponse('snapshot', 'missing snapshot object');
  }
  const snapshot = parseSessionSnapshot(obj.snapshot, 'snapshot');
  return {
    cascade_id,
    step_count,
    first_idx,
    last_idx,
    snapshot,
  };
}
