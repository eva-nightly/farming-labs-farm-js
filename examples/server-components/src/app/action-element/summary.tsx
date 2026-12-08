"use client";
import { useState, type ReactNode } from "react";
import { summarize } from "./actions";

// @uxid examples/server-components/src/app/action-element/summary::Summary
export function Summary() {
  const [summary, setSummary] = useState<ReactNode>(null);
  return (
    <div>
      <button /* @uxid examples/server-components/src/app/action-element/summary::Summary.button */ type="button" onClick={async () => setSummary(await summarize())}>
        Summarize
      </button>
      {summary}
    </div>
  );
}
