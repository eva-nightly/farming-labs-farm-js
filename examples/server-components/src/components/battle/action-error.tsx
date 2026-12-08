"use client";
import { useState } from "react";

// @uxid examples/server-components/src/components/battle/action-error::ActionErrorButton
export function ActionErrorButton({ fail }: { fail: () => Promise<string> }) {
  const [result, setResult] = useState("idle");
  return (
    <>
      <button /* @uxid examples/server-components/src/components/battle/action-error::ActionErrorButton.button */
        type="button"
        onClick={() =>
          fail().then(
            (value) => setResult(`ok ${value}`),
            () => setResult("rejected"),
          )
        }
      >
        Run failing action
      </button>
      <output data-testid="action-error-result">{result}</output>
    </>
  );
}
