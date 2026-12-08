import { VoteForm } from "./vote-form";

export const dynamic = "force-dynamic";

// useActionState in a client component, posted with and without JavaScript.
// @uxid examples/server-components/src/app/action-state/page::ActionStatePage
export default function ActionStatePage() {
  return (
    <section>
      <h1>Action state</h1>
      <VoteForm />
    </section>
  );
}
