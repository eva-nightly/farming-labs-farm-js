import { reserveSeat } from "./actions";

export const dynamic = "force-dynamic";

// Server actions posted without JavaScript, where the browser shows the response itself.
// @uxid examples/server-components/src/app/action-nojs/page::ActionNoJsPage
export default function ActionNoJsPage() {
  return (
    <section>
      <h1>Action without JavaScript</h1>
      <form /* @uxid examples/server-components/src/app/action-nojs/page::ActionNoJsPage.form */ action={reserveSeat}>
        <input /* @uxid examples/server-components/src/app/action-nojs/page::ActionNoJsPage.seat */ name="seat" aria-label="Seat" defaultValue="12A" />
        <button /* @uxid examples/server-components/src/app/action-nojs/page::ActionNoJsPage.button */ type="submit">Reserve</button>
      </form>
    </section>
  );
}
