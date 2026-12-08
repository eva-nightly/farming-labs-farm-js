import { getActionUser } from "../../server/action-middleware";
import { recordUser } from "./actions";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/action-middleware/page::ActionMiddlewarePage
export default function ActionMiddlewarePage() {
  return (
    <section>
      <h1>Action middleware</h1>
      <p data-testid="action-user">{getActionUser()}</p>
      <form /* @uxid examples/server-components/src/app/action-middleware/page::ActionMiddlewarePage.form */ action={recordUser}>
        <button /* @uxid examples/server-components/src/app/action-middleware/page::ActionMiddlewarePage.button */ type="submit">Record user</button>
      </form>
    </section>
  );
}
