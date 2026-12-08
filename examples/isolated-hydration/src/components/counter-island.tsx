"use client";
import { useState } from "react";

export const island = "load";

// @uxid examples/isolated-hydration/src/components/counter-island::CounterIsland
export function CounterIsland({ start }: { start: number }) {
  const [count, setCount] = useState(start);
  return (
    <button /* @uxid examples/isolated-hydration/src/components/counter-island::CounterIsland.button */ type="button" data-testid="counter" onClick={() => setCount(count + 1)}>
      count: {count}
    </button>
  );
}
