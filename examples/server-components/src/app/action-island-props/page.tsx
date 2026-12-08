import { getPageCount } from "../../server/layout-count";
import { bumpPage } from "../action-layout/actions";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/action-island-props/page::ActionIslandPropsPage
export default function ActionIslandPropsPage() {
  return (
    <section>
      <h1>Action island props</h1>
      <p data-testid="page-count">Page count: {getPageCount()}</p>
      <form /* @uxid examples/server-components/src/app/action-island-props/page::ActionIslandPropsPage.form */ action={bumpPage}>
        <button /* @uxid examples/server-components/src/app/action-island-props/page::ActionIslandPropsPage.button */ type="submit">Bump page</button>
      </form>
    </section>
  );
}
