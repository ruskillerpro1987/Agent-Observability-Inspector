// CONTRACT-STUB
export interface RuleReader {
  homeDir: string | null;
  listDir(path: string): string[] | null;
  readText(path: string): string | null;
}

export function isAlwaysOnRule(text: string): boolean {
  void text;
  throw new Error('not implemented: step 9.22');
}

export function autoLoadedRulePaths(workspaceRoot: string, reader: RuleReader): string[] {
  void workspaceRoot;
  void reader;
  throw new Error('not implemented: step 9.22');
}
