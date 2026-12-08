"use client";
import { useState } from "react";

// @uxid benchmarks/server-components-payload/app/src/components/copy-button::CopyButton
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button /* @uxid benchmarks/server-components-payload/app/src/components/copy-button::CopyButton.button */
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(text);
        setCopied(true);
      }}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
