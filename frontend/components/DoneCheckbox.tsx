"use client";

import { save, useStored } from "@/lib/progress";

export function DoneCheckbox({ id, problem }: { id: string; problem: string }) {
  const done = useStored(`done:${problem}`) === "1";
  return (
    <input
      type="checkbox"
      id={id}
      checked={done}
      onChange={(event) => save(`done:${problem}`, event.target.checked ? "1" : "0")}
    />
  );
}
