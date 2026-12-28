"use client";

import { useState } from "react";
import { save, useStored } from "@/lib/progress";

export function NoteBox({ id, problem }: { id: string; problem: string }) {
  const stored = useStored(`note:${problem}`);
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  return (
    <>
      <textarea
        id={id}
        value={draft ?? stored}
        onChange={(event) => {
          const ok = save(`note:${problem}`, event.target.value);
          setDraft(ok ? null : event.target.value);
          setStatus(ok ? "Saved in this browser" : "Could not save in this browser");
        }}
        onBlur={() => setStatus("")}
      />
      <div className="saved" role="status">{status}</div>
    </>
  );
}
