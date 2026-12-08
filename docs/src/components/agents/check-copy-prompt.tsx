"use client";

import { useEffect, useState } from "react";

/** "Copy prompt to fix" on a report. Copying needs JavaScript, so the button appears once hydrated. */
// @uxid docs/src/components/agents/check-copy-prompt::AgentCheckCopyPrompt
export function AgentCheckCopyPrompt({
  prompt,
  className,
}: {
  prompt: string;
  className?: string;
}) {
  return (
    <AgentCheckCopyText
      text={prompt}
      label="Copy prompt to fix"
      copied="Prompt copied"
      className={className}
    />
  );
}

/** A button that copies `text`, shown once hydrated. */
// @uxid docs/src/components/agents/check-copy-prompt::AgentCheckCopyText
export function AgentCheckCopyText({
  text,
  label,
  copied,
  className,
}: {
  text: string;
  label: string;
  copied: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (copy === "idle") return;
    const reset = setTimeout(() => setCopy("idle"), 2400);
    return () => clearTimeout(reset);
  }, [copy]);

  return (
    <button /* @uxid docs/src/components/agents/check-copy-prompt::AgentCheckCopyText.button */
      type="button"
      className={className}
      hidden={!ready}
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setCopy("copied"),
          () => setCopy("failed"),
        )
      }
    >
      {copy === "copied" ? copied : copy === "failed" ? "Copy failed" : label}
    </button>
  );
}
