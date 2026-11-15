// CONTRACT-STUB

export interface SessionReader {
  fileExists(path: string): Promise<boolean>;
  readSession(path: string): Promise<unknown>;
}

export type ToolOutcome =
  | { ok: true; payload: Record<string, unknown> }
  | { ok: false; message: string };

export function limitStrings<T>(value: T, maxChars: number): { value: T; count: number } {
  void value;
  void maxChars;
  throw new Error('CONTRACT-STUB');
}

export function sessionPath(dir: string, id: string): string {
  void dir;
  void id;
  throw new Error('CONTRACT-STUB');
}

export async function listSubagents(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  void args;
  void defaultDir;
  void reader;
  throw new Error('CONTRACT-STUB');
}

export async function checkSubagentTool(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  void args;
  void defaultDir;
  void reader;
  throw new Error('CONTRACT-STUB');
}

export async function getSteps(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  void args;
  void defaultDir;
  void reader;
  throw new Error('CONTRACT-STUB');
}
