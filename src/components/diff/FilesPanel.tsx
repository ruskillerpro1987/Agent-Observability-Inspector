import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { getTimeTravelSnapshot, IpcCommandError } from '../../services/ipcClient';
import { useSessionStore } from '../../store/useSessionStore';
import type {
  FileCompleteness,
  FilePatch,
  FileSnapshot,
  GateRun,
  GateSummary,
  TimeTravelSnapshot,
} from '../../types/timetravel';
import { DiffViewer } from './DiffViewer';
import { lineDiff } from './lineDiff';
import { TimeTravelBar } from './TimeTravelBar';

export interface FilesPanelProps {
  cascadeId: string;
  stepIdxs: number[];
}

type CompareMode = 'prev' | 'custom';

type LoadState =
  | { status: 'loading' }
  | { status: 'invalid_base' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      current: TimeTravelSnapshot;
      base: TimeTravelSnapshot | null;
      baseIdx: number | null;
    };

const COMPLETENESS_LABELS: Record<FileCompleteness, string> = {
  Full: 'Полный',
  Partial: 'Частичный',
  Conflict: 'Конфликт',
};

const GATE_ENTRIES: ReadonlyArray<{ key: keyof GateSummary; label: string }> = [
  { key: 'typecheck', label: 'typecheck' },
  { key: 'build', label: 'build' },
  { key: 'tests', label: 'tests' },
  { key: 'cargo_test', label: 'cargo test' },
];

function formatSnapshotError(err: unknown): string {
  if (err instanceof IpcCommandError) {
    return err.code !== null ? `Ошибка ${err.code}: ${err.message}` : `Ошибка: ${err.message}`;
  }
  if (err instanceof Error) {
    return `Ошибка: ${err.message}`;
  }
  return `Ошибка: ${String(err)}`;
}

function arePatchesEqual(a: readonly FilePatch[], b: readonly FilePatch[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (
      a[i].step_idx !== b[i].step_idx ||
      a[i].call_id !== b[i].call_id ||
      a[i].tool !== b[i].tool ||
      a[i].target !== b[i].target ||
      a[i].replacement !== b[i].replacement
    ) {
      return false;
    }
  }
  return true;
}

function areFileSnapshotsEqual(a: FileSnapshot, b: FileSnapshot): boolean {
  if (
    a.path !== b.path ||
    a.completeness !== b.completeness ||
    a.content !== b.content ||
    a.deleted !== b.deleted ||
    !arePatchesEqual(a.partial_patches, b.partial_patches) ||
    a.conflicts.length !== b.conflicts.length
  ) {
    return false;
  }
  for (let i = 0; i < a.conflicts.length; i++) {
    const ca = a.conflicts[i];
    const cb = b.conflicts[i];
    if (
      ca.step_idx !== cb.step_idx ||
      ca.call_id !== cb.call_id ||
      ca.tool !== cb.tool ||
      ca.reason !== cb.reason ||
      ca.target !== cb.target ||
      ca.replacement !== cb.replacement
    ) {
      return false;
    }
  }
  return true;
}

function getOwnFile(
  files: Record<string, FileSnapshot> | undefined,
  path: string,
): FileSnapshot | null {
  if (files !== undefined && Object.prototype.hasOwnProperty.call(files, path)) {
    return files[path];
  }
  return null;
}

function computeFileCounters(
  currentFile: FileSnapshot,
  baseFile: FileSnapshot | null,
): { added: number; removed: number } | null {
  if (currentFile.completeness === 'Partial' || currentFile.content === null) {
    return null;
  }
  if (baseFile !== null && baseFile.content === null) {
    return null;
  }
  const diff = lineDiff(baseFile?.content ?? null, currentFile.content);
  if ('tooLarge' in diff) {
    return null;
  }
  return { added: diff.added, removed: diff.removed };
}

function formatGateRun(label: string, run: GateRun | null): string {
  if (run === null) {
    return `${label}: не запускался`;
  }
  if (run.exit_code === null) {
    return `${label}: шаг ${run.step_idx}, код неизвестен`;
  }
  return `${label}: шаг ${run.step_idx}, код ${run.exit_code}`;
}

/** Renders the Time-Travel "Файлы" tab with step slider, file list, diff viewer, and gates. */
export function FilesPanel({ cascadeId, stepIdxs }: FilesPanelProps): React.JSX.Element {
  const selectedStepIdx = useSessionStore((state) => state.selectedStepIdx);
  const selectStep = useSessionStore((state) => state.selectStep);

  const [compareMode, setCompareMode] = useState<CompareMode>('prev');
  const [customBaseIdx, setCustomBaseIdx] = useState<number>(stepIdxs[0]);
  const [showUnchanged, setShowUnchanged] = useState<boolean>(false);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });

  const requestIdRef = useRef(0);

  const currentIdx =
    selectedStepIdx !== null && stepIdxs.includes(selectedStepIdx)
      ? selectedStepIdx
      : stepIdxs[stepIdxs.length - 1];

  const effectiveCustomBaseIdx = stepIdxs.includes(customBaseIdx) ? customBaseIdx : stepIdxs[0];

  let baseIdx: number | null = null;
  let invalidCustomBase = false;
  if (compareMode === 'prev') {
    const pos = stepIdxs.indexOf(currentIdx);
    baseIdx = pos > 0 ? stepIdxs[pos - 1] : null;
  } else if (effectiveCustomBaseIdx >= currentIdx) {
    invalidCustomBase = true;
  } else {
    baseIdx = effectiveCustomBaseIdx;
  }

  useEffect(() => {
    const reqId = ++requestIdRef.current;
    if (invalidCustomBase) {
      setLoadState({ status: 'invalid_base' });
      return;
    }

    setLoadState({ status: 'loading' });
    let cancelled = false;

    const currentPromise = getTimeTravelSnapshot(cascadeId, currentIdx);
    const basePromise =
      baseIdx !== null ? getTimeTravelSnapshot(cascadeId, baseIdx) : Promise.resolve(null);

    Promise.all([currentPromise, basePromise]).then(
      ([currentSnap, baseSnap]) => {
        if (cancelled || requestIdRef.current !== reqId) {
          return;
        }
        setSelectedPath((prev) =>
          prev !== null &&
          Object.prototype.hasOwnProperty.call(currentSnap.snapshot.files, prev)
            ? prev
            : null,
        );
        setLoadState({
          status: 'ready',
          current: currentSnap,
          base: baseSnap,
          baseIdx,
        });
      },
      (err: unknown) => {
        if (cancelled || requestIdRef.current !== reqId) {
          return;
        }
        setLoadState({
          status: 'error',
          message: formatSnapshotError(err),
        });
      },
    );

    return () => {
      cancelled = true;
    };
  }, [cascadeId, currentIdx, baseIdx, invalidCustomBase]);

  const renderBody = (): React.JSX.Element => {
    if (loadState.status === 'invalid_base') {
      return <p>Базовый шаг должен быть раньше текущего</p>;
    }
    if (loadState.status === 'loading') {
      return <p role="status">Загрузка снимка…</p>;
    }
    if (loadState.status === 'error') {
      return <p role="alert">{loadState.message}</p>;
    }

    const currentFiles = loadState.current.snapshot.files;
    const baseFiles = loadState.base?.snapshot.files;
    const sortedFiles = Object.values(currentFiles).sort((a, b) =>
      a.path < b.path ? -1 : a.path > b.path ? 1 : 0,
    );

    const visibleFiles = sortedFiles.filter((file) => {
      if (showUnchanged || baseFiles === undefined) {
        return true;
      }
      const baseFile = getOwnFile(baseFiles, file.path);
      return baseFile === null || !areFileSnapshotsEqual(file, baseFile);
    });

    const selectedFile =
      selectedPath !== null ? getOwnFile(currentFiles, selectedPath) : null;
    const baseLabel =
      loadState.baseIdx !== null
        ? `нет в снимке шага ${loadState.baseIdx}`
        : 'нет в начальном состоянии';

    return (
      <>
        <label>
          <input
            type="checkbox"
            checked={showUnchanged}
            onChange={(e) => setShowUnchanged(e.target.checked)}
          />
          Показать без изменений
        </label>

        {visibleFiles.length === 0 ? (
          <p>Нет изменённых файлов</p>
        ) : (
          <ul aria-label="Файлы на шаге">
            {visibleFiles.map((file) => {
              const baseFile = getOwnFile(baseFiles, file.path);
              const counters = computeFileCounters(file, baseFile);
              return (
                <li key={file.path}>
                  <button
                    type="button"
                    aria-pressed={selectedPath === file.path}
                    onClick={() => setSelectedPath(file.path)}
                  >
                    {file.path}
                  </button>
                  <span>{COMPLETENESS_LABELS[file.completeness]}</span>
                  {file.deleted && <span>удалён</span>}
                  {counters !== null && (
                    <>
                      <span>{`+${counters.added}`}</span>
                      <span>{`\u2212${counters.removed}`}</span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {selectedFile === null ? (
          <p>Выберите файл</p>
        ) : (
          <DiffViewer
            current={selectedFile}
            base={getOwnFile(baseFiles, selectedFile.path)}
            baseLabel={baseLabel}
          />
        )}

        <ul aria-label="Проверки">
          {GATE_ENTRIES.map(({ key, label }) => (
            <li key={key}>{formatGateRun(label, loadState.current.snapshot.gates[key])}</li>
          ))}
        </ul>
      </>
    );
  };

  return (
    <div className="files-panel">
      <div className="files-toolbar">
        <TimeTravelBar stepIdxs={stepIdxs} currentIdx={currentIdx} onSelect={selectStep} />
        <div role="radiogroup" aria-label="Сравнение">
          <label>
            <input
              type="radio"
              name={`compare-mode-${cascadeId}`}
              checked={compareMode === 'prev'}
              onChange={() => setCompareMode('prev')}
            />
            С предыдущим шагом
          </label>
          <label>
            <input
              type="radio"
              name={`compare-mode-${cascadeId}`}
              checked={compareMode === 'custom'}
              onChange={() => setCompareMode('custom')}
            />
            С шага…
          </label>
        </div>
        {compareMode === 'custom' && (
          <select
            aria-label="Базовый шаг"
            value={String(effectiveCustomBaseIdx)}
            onChange={(e) => setCustomBaseIdx(Number(e.target.value))}
          >
            {stepIdxs.map((idx) => (
              <option key={idx} value={String(idx)}>
                {idx}
              </option>
            ))}
          </select>
        )}
      </div>
      {renderBody()}
    </div>
  );
}
