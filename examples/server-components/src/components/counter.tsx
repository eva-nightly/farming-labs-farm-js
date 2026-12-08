"use client";
import { useState } from "react";

// @uxid examples/server-components/src/components/counter::Counter
export function Counter({ start, label = "Count" }: { start: number; label?: string }) {
  const [count, setCount] = useState(start);
  return (
    <button /* @uxid examples/server-components/src/components/counter::Counter-4.button */ type="button" onClick={() => setCount(count + 1)}>
      {`${label}: ${count}`}
    </button>
  );
}
