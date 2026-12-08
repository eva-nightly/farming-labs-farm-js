import { SubmitButton } from "../../../components/battle/submit-button";
import { readSaved, saveAction } from "../action-error/actions";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/battle/form-status/page::FormStatusPage
export default async function FormStatusPage() {
  return (
    <section>
      <h1>Form status</h1>
      <p data-testid="saved">{`saved: ${await readSaved()}`}</p>
      <form /* @uxid examples/server-components/src/app/battle/form-status/page::FormStatusPage.form */ action={saveAction}>
        <input /* @uxid examples/server-components/src/app/battle/form-status/page::FormStatusPage.note */ name="note" aria-label="Note" />
        <SubmitButton />
      </form>
    </section>
  );
}
