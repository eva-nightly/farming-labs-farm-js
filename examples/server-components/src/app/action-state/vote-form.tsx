"use client";
import { useActionState, useState } from "react";
import { vote, type VoteState } from "./actions";

// @uxid examples/server-components/src/app/action-state/vote-form::VoteForm
export function VoteForm() {
  const [state, action, pending] = useActionState(vote, { count: 0, last: "none" } as VoteState);
  const [clicks, setClicks] = useState(0);
  return (
    <form /* @uxid examples/server-components/src/app/action-state/vote-form::VoteForm.form */ action={action}>
      <p data-testid="vote-result">
        votes: {state.count}, last: {state.last}
      </p>
      <input /* @uxid examples/server-components/src/app/action-state/vote-form::VoteForm.choice */ name="choice" aria-label="Choice" defaultValue="tea" />
      <button /* @uxid examples/server-components/src/app/action-state/vote-form::VoteForm.button */ type="submit" disabled={pending}>
        Vote
      </button>
      <button /* @uxid examples/server-components/src/app/action-state/vote-form::VoteForm.button-2 */ type="button" onClick={() => setClicks(clicks + 1)}>
        Vote form clicks: {clicks}
      </button>
    </form>
  );
}
