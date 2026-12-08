import { getPageCount } from "../../server/layout-count";
import { bumpLayout, bumpPage } from "./actions";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/action-layout/page::ActionLayoutPage
export default function ActionLayoutPage() {
  return (
    <section>
      <h1>Action layout</h1>
      <p data-testid="page-count">Page count: {getPageCount()}</p>
      <form /* @uxid examples/server-components/src/app/action-layout/page::ActionLayoutPage.form */ action={bumpLayout}>
        <button /* @uxid examples/server-components/src/app/action-layout/page::ActionLayoutPage.button */ type="submit">Bump layout</button>
      </form>
      <form /* @uxid examples/server-components/src/app/action-layout/page::ActionLayoutPage.form-2 */ action={bumpPage}>
        <button /* @uxid examples/server-components/src/app/action-layout/page::ActionLayoutPage.button-2 */ type="submit">Bump page</button>
      </form>
    </section>
  );
}
