"use client";
import { useState } from "react";

export const island = "load";

// @uxid examples/isolated-hydration/src/components/svg-island::SvgIsland
export function SvgIsland() {
  const [active, setActive] = useState(false);
  return (
    <circle /* @uxid examples/isolated-hydration/src/components/svg-island::SvgIsland.circle */
      data-testid="svg-circle"
      cx="50"
      cy="50"
      r={active ? 40 : 20}
      fill={active ? "green" : "gray"}
      onClick={() => setActive(true)}
    />
  );
}
