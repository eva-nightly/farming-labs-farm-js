"use client";

import { useState } from "react";

// @uxid examples/basic/src/app/hmr-e2e/default-export-counter::DefaultExportCounter
export default function DefaultExportCounter() {
  const [count, setCount] = useState(0);
  return (
    <button /* @uxid examples/basic/src/app/hmr-e2e/default-export-counter::DefaultExportCounter.button */ type="button" data-testid="default-export" onClick={() => setCount(count + 1)}>
      default export {count}
    </button>
  );
}
