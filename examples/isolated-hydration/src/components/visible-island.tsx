"use client";
import { useState } from "react";

export const island = "visible";

// @uxid examples/isolated-hydration/src/components/visible-island::VisibleIsland
export function VisibleIsland() {
  const [clicked, setClicked] = useState(false);
  return (
    <button /* @uxid examples/isolated-hydration/src/components/visible-island::VisibleIsland.button */ type="button" data-testid="visible" onClick={() => setClicked(true)}>
      {clicked ? "visible: clicked" : "visible: ready"}
    </button>
  );
}
