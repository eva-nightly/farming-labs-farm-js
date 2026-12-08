"use client";
import { useState } from "react";

export const island = "interaction";

// @uxid examples/isolated-hydration/src/components/dismiss-island::DismissIsland
export function DismissIsland({ label }: { label: string }) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <button /* @uxid examples/isolated-hydration/src/components/dismiss-island::DismissIsland.button */ type="button" data-testid="dismiss" onClick={() => setDismissed(true)}>
      {dismissed ? "dismissed" : label}
    </button>
  );
}
