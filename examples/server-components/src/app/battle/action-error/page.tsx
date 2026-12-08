import { ActionErrorButton } from "../../../components/battle/action-error";
import { failingAction } from "./actions";

// @uxid examples/server-components/src/app/battle/action-error/page::ActionErrorPage
export default function ActionErrorPage() {
  return (
    <section>
      <h1>Action error</h1>
      <ActionErrorButton fail={failingAction} />
    </section>
  );
}
