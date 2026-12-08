"use client";
import { useState } from "react";

export const island = "load";

// @uxid examples/isolated-hydration/src/components/option-island::OptionIsland
export function OptionIsland() {
  const [extra, setExtra] = useState(false);
  return (
    <>
      <option /* @uxid examples/isolated-hydration/src/components/option-island::OptionIsland.option */ value="alpha" data-testid="option-alpha">
        {extra ? "alpha (hydrated)" : "alpha"}
      </option>
      {extra ? <option /* @uxid examples/isolated-hydration/src/components/option-island::OptionIsland.option-2 */ value="beta">beta</option> : null}
      <option /* @uxid examples/isolated-hydration/src/components/option-island::OptionIsland.option-3 */ value="trigger" data-testid="option-trigger" onClick={() => setExtra(true)}>
        trigger
      </option>
    </>
  );
}
