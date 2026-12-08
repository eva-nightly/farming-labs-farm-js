"use client";
import { useState, type ReactNode } from "react";

// @uxid examples/server-components/src/components/battle/nested::Inner
function Inner() {
  const [on, setOn] = useState(false);
  return (
    <button /* @uxid examples/server-components/src/components/battle/nested::Inner.button */ type="button" onClick={() => setOn(!on)}>
      {on ? "inner on" : "inner off"}
    </button>
  );
}

// @uxid examples/server-components/src/components/battle/nested::Outer
export function Outer({ children }: { children?: ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <div data-testid="outer">
      <button /* @uxid examples/server-components/src/components/battle/nested::Outer.button */ type="button" onClick={() => setCount(count + 1)}>
        {`outer ${count}`}
      </button>
      <Inner />
      <div data-testid="outer-children">{children}</div>
    </div>
  );
}
