"use client";
import { useSharedKitLabel } from "../../lib/kit-shared";

// @uxid examples/server-components/src/components/compat/kit-label::KitLabel
export function KitLabel() {
  const { label, click } = useSharedKitLabel();
  return (
    <button /* @uxid examples/server-components/src/components/compat/kit-label::KitLabel.button */ type="button" data-testid="kit-label" onClick={click}>
      {label}
    </button>
  );
}
