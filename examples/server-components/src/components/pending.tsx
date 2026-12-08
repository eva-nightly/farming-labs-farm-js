"use client";
import { useFormStatus } from "react-dom";

// @uxid examples/server-components/src/components/pending::Pending
function Pending() {
  const { pending } = useFormStatus();
  return (
    <button /* @uxid examples/server-components/src/components/pending::Pending.button */ type="submit" data-testid="pending" data-pending={String(pending)}>
      {pending ? "Saving" : "Finish"}
    </button>
  );
}

// React reads useFormStatus from a form it renders, so the form is part of the client component.
// @uxid examples/server-components/src/components/pending::PendingForm
export function PendingForm({ action }: { action: () => Promise<void> }) {
  return (
    <form /* @uxid examples/server-components/src/components/pending::PendingForm.form */ action={action}>
      <Pending />
    </form>
  );
}
