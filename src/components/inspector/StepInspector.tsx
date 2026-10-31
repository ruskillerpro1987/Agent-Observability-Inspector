import React from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { StepCard } from '../stream/StepCard';

export function StepInspector(): React.JSX.Element {
  const details = useSessionStore((s) => s.details);
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);

  if (selectedStepIdx === null || !details) {
    return <p>Подробности шага появятся здесь</p>;
  }

  const step = details.steps.find((s) => s.idx === selectedStepIdx);
  if (!step) {
    return <p>Подробности шага появятся здесь</p>;
  }

  return <StepCard key={step.idx} step={step} />;
}
