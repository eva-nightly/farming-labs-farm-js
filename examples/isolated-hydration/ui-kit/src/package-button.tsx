"use client";
import { useState } from "react";

// @uxid examples/isolated-hydration/ui-kit/src/package-button::PackageButton
export function PackageButton({ label }: { label: string }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button /* @uxid examples/isolated-hydration/ui-kit/src/package-button::PackageButton.button */ type="button" data-testid="package-button" onClick={() => setPressed(true)}>
      {pressed ? "package pressed" : label}
    </button>
  );
}
