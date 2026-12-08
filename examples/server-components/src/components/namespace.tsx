"use client";
import { useState } from "react";

// @uxid examples/server-components/src/components/namespace::Badge
export function Badge({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button /* @uxid examples/server-components/src/components/namespace::Badge-2.button */ type="button" data-testid="namespace-badge" onClick={() => setCount(count + 1)}>
      {`${label} ${count}`}
    </button>
  );
}
