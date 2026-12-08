"use client";

import { useState } from "react";

// @uxid examples/basic/src/app/hmr-e2e/named-export-counter::NamedExportCounter
export function NamedExportCounter() {
  const [count, setCount] = useState(0);
  return (
    <button /* @uxid examples/basic/src/app/hmr-e2e/named-export-counter::NamedExportCounter.button */ type="button" data-testid="named-export" onClick={() => setCount(count + 1)}>
      named export {count}
    </button>
  );
}
