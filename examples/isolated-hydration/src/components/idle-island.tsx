"use client";
import { useState } from "react";

export const island = "idle";

// @uxid examples/isolated-hydration/src/components/idle-island::IdleIsland
export function IdleIsland() {
  const [clicked, setClicked] = useState(false);
  return (
    <button /* @uxid examples/isolated-hydration/src/components/idle-island::IdleIsland.button */ type="button" data-testid="idle" onClick={() => setClicked(true)}>
      {clicked ? "idle: clicked" : "idle: ready"}
    </button>
  );
}
