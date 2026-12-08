"use client";
import { useFormStatus } from "react-dom";

// @uxid examples/server-components/src/components/battle/submit-button::SubmitButton
export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button /* @uxid examples/server-components/src/components/battle/submit-button::SubmitButton.button */ type="submit" disabled={pending}>
      {pending ? "Saving" : "Save"}
    </button>
  );
}
