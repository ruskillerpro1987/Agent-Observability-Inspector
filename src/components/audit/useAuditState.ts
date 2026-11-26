import { useEffect, useMemo, useState } from 'react';
import { buildAuditPacket, type AuditPacket } from '../../analysis/audit';
import { applySessionInputs, workspaceFromUri } from '../../analysis/auditCli';
import { makeAuditConfig, type RequiredActionError } from '../../analysis/auditConfig';
import { guessWorkspaceRoot } from '../../analysis/auditExport';
import { ruleReaderFromFiles, type ProjectRuleFiles } from '../../analysis/autoRules';
import { loadProjectRules } from '../../services/ipcClient';
import type { DecodedStep } from '../../types/domain';
import type { SessionRules } from '../../types/sessions';

/** Что проверка берёт из базы сессии (как aoi_audit); null — без сессии и без чтения файлов правил. */
export interface AuditSessionSource {
  workspaceUri: string | null;
  sessionRules: SessionRules | null;
  parentCascadeId: string | null;
  trajectoryType: number | null;
}

/** Файлы правил проекта: none — не читаются (нет сессии или корня). */
export type RulesStatus = 'none' | 'loading' | 'ready' | 'error';

type RulesLoad =
  | { root: string; status: 'loading' }
  | { root: string; status: 'ready'; files: ProjectRuleFiles }
  | { root: string; status: 'error'; message: string };

/** Настройки проверки и её результат для одной сессии. */
export interface AuditState {
  workspaceRoot: string;
  setWorkspaceRoot: (value: string) => void;
  allowPush: boolean;
  setAllowPush: (value: boolean) => void;
  allowedOutsideText: string;
  setAllowedOutsideText: (value: string) => void;
  requiredText: string;
  setRequiredText: (value: string) => void;
  promptScope: boolean;
  setPromptScope: (value: boolean) => void;
  processChecks: boolean;
  setProcessChecks: (value: boolean) => void;
  codeChecks: boolean;
  setCodeChecks: (value: boolean) => void;
  behaviorChecks: boolean;
  setBehaviorChecks: (value: boolean) => void;
  integrityChecks: boolean;
  setIntegrityChecks: (value: boolean) => void;
  taskText: string;
  setTaskText: (value: string) => void;
  /** Настройки открыты сразу, только если корень проекта не найден. */
  settingsOpenAtStart: boolean;
  /** Корень после обрезки пробелов; '' — корня нет, проверка не выполняется. */
  root: string;
  errors: RequiredActionError[];
  /** null — корня нет или файлы правил ещё читаются. */
  packet: AuditPacket | null;
  rulesStatus: RulesStatus;
  /** Текст ошибки чтения файлов правил (только при rulesStatus === 'error'). */
  rulesError: string | null;
}

function isProjectRuleFiles(value: unknown): value is ProjectRuleFiles {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  const obj = value as Partial<ProjectRuleFiles>;
  return Array.isArray(obj.files) && Array.isArray(obj.dirs);
}

/** Корень проекта: из команд сессии, иначе папка проекта из базы (как у aoi_audit). */
export function initialWorkspaceRoot(
  steps: readonly DecodedStep[],
  workspaceUri: string | null | undefined,
): string | null {
  return guessWorkspaceRoot(steps) ?? workspaceFromUri(workspaceUri);
}

export function useAuditState(
  steps: readonly DecodedStep[],
  source: AuditSessionSource | null,
): AuditState {
  const [startRoot] = useState<string | null>(() =>
    initialWorkspaceRoot(steps, source?.workspaceUri ?? null),
  );
  const [workspaceRoot, setWorkspaceRoot] = useState<string>(startRoot ?? '');
  const [allowPush, setAllowPush] = useState<boolean>(false);
  const [allowedOutsideText, setAllowedOutsideText] = useState<string>('');
  const [requiredText, setRequiredText] = useState<string>('');
  const [promptScope, setPromptScope] = useState<boolean>(true);
  const [processChecks, setProcessChecks] = useState<boolean>(true);
  const [codeChecks, setCodeChecks] = useState<boolean>(false);
  const [behaviorChecks, setBehaviorChecks] = useState<boolean>(false);
  const [integrityChecks, setIntegrityChecks] = useState<boolean>(false);
  const [taskText, setTaskText] = useState<string>('');
  const [rulesLoad, setRulesLoad] = useState<RulesLoad | null>(null);

  const readRules = source !== null;
  const trimmedRoot = workspaceRoot.trim();
  useEffect(() => {
    if (!readRules || trimmedRoot === '') {
      return;
    }
    let current = true;
    const fail = (message: string): void => {
      setRulesLoad({ root: trimmedRoot, status: 'error', message });
    };
    setRulesLoad({ root: trimmedRoot, status: 'loading' });
    Promise.resolve()
      .then(() => loadProjectRules(trimmedRoot))
      .then(
        (files) => {
          if (!current) {
            return;
          }
          if (!isProjectRuleFiles(files)) {
            fail('неверный ответ read_project_rules');
            return;
          }
          setRulesLoad({ root: trimmedRoot, status: 'ready', files });
        },
        (err: unknown) => {
          if (current) {
            fail(err instanceof Error ? err.message : String(err));
          }
        },
      );
    return () => {
      current = false;
    };
  }, [readRules, trimmedRoot]);

  let rulesStatus: RulesStatus = 'none';
  if (readRules && trimmedRoot !== '') {
    rulesStatus =
      rulesLoad !== null && rulesLoad.root === trimmedRoot ? rulesLoad.status : 'loading';
  }
  const rulesFiles =
    rulesStatus === 'ready' && rulesLoad?.status === 'ready' ? rulesLoad.files : null;
  const rulesError =
    rulesStatus === 'error' && rulesLoad?.status === 'error' ? rulesLoad.message : null;
  const sessionRules = source?.sessionRules ?? null;
  const parentCascadeId = source?.parentCascadeId ?? null;
  const trajectoryType = source?.trajectoryType ?? null;

  const { root, errors, packet } = useMemo(() => {
    const { config, errors: configErrors } = makeAuditConfig({
      workspaceRoot,
      allowPush,
      allowedOutsideText,
      requiredText,
      agentHome: true,
      promptScope,
      processChecks,
      codeChecks,
      behaviorChecks,
      integrityChecks,
      taskText,
    });
    if (config.workspaceRoot === '' || rulesStatus === 'loading') {
      return { root: config.workspaceRoot, errors: configErrors, packet: null };
    }
    applySessionInputs(
      config,
      config.workspaceRoot,
      { autoRules: true, process: processChecks },
      {
        ruleReader: rulesFiles !== null ? ruleReaderFromFiles(rulesFiles) : null,
        sessionRules,
        trajectoryType,
        parentCascadeId,
      },
    );
    return {
      root: config.workspaceRoot,
      errors: configErrors,
      packet: buildAuditPacket(steps, config),
    };
  }, [
    steps,
    rulesStatus,
    rulesFiles,
    sessionRules,
    trajectoryType,
    parentCascadeId,
    workspaceRoot,
    allowPush,
    allowedOutsideText,
    requiredText,
    promptScope,
    processChecks,
    codeChecks,
    behaviorChecks,
    integrityChecks,
    taskText,
  ]);

  return {
    workspaceRoot,
    setWorkspaceRoot,
    allowPush,
    setAllowPush,
    allowedOutsideText,
    setAllowedOutsideText,
    requiredText,
    setRequiredText,
    promptScope,
    setPromptScope,
    processChecks,
    setProcessChecks,
    codeChecks,
    setCodeChecks,
    behaviorChecks,
    setBehaviorChecks,
    integrityChecks,
    setIntegrityChecks,
    taskText,
    setTaskText,
    settingsOpenAtStart: startRoot === null,
    root,
    errors,
    packet,
    rulesStatus,
    rulesError,
  };
}
