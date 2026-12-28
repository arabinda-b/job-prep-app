"use client";

import { useDoneCount } from "@/lib/progress";

export function DayProgress({ keys }: { keys: string[] }) {
  const done = useDoneCount(keys);
  return <span className="day-progress">{done}/{keys.length}</span>;
}

export function ProgressMeter({ keys }: { keys: string[] }) {
  const done = useDoneCount(keys);
  return (
    <div className="meter-row">
      <progress max={keys.length} value={done} aria-label="Problems done" />
      <span>{done} of {keys.length} problems done</span>
    </div>
  );
}
