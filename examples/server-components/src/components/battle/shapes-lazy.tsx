"use client";
import { useState } from "react";

// @uxid examples/server-components/src/components/battle/shapes-lazy::LazyPanel
export default function LazyPanel() {
  const [count, setCount] = useState(0);
  return (
    <button /* @uxid examples/server-components/src/components/battle/shapes-lazy::LazyPanel.button */ type="button" data-testid="lazy" onClick={() => setCount(count + 1)}>
      {`lazy: ${count}`}
    </button>
  );
}
