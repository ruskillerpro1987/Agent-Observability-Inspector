// CONTRACT-STUB
import type React from 'react';
import type { SessionTelemetry } from '../../types/telemetry';

export interface TelemetryHeaderProps {
  telemetry: SessionTelemetry | undefined;
  stepIdxs: readonly number[];
  onJumpToStep: (idx: number) => void;
}

export function TelemetryHeader(props: TelemetryHeaderProps): React.JSX.Element {
  void props;
  throw new Error('not implemented: step 5.2-B');
}
