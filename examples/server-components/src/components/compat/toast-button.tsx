"use client";
import { toast } from "sonner";

// @uxid examples/server-components/src/components/compat/toast-button::ToastButton
export function ToastButton() {
  return (
    <button /* @uxid examples/server-components/src/components/compat/toast-button::ToastButton.button */ type="button" onClick={() => toast("Saved from a client component")}>
      Show toast
    </button>
  );
}
