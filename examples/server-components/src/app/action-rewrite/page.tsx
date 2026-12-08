import { listTodos } from "../../server/todos";
import { addTodo } from "../action/actions";

export const dynamic = "force-dynamic";

// The page a middleware rewrite shows at /action-rewrite/alias.
// @uxid examples/server-components/src/app/action-rewrite/page::ActionRewritePage
export default function ActionRewritePage() {
  return (
    <section>
      <h1>Action rewrite</h1>
      <ul data-testid="todos">
        {listTodos().map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
      <form /* @uxid examples/server-components/src/app/action-rewrite/page::ActionRewritePage.form */ action={addTodo}>
        <input /* @uxid examples/server-components/src/app/action-rewrite/page::ActionRewritePage.title */ name="title" aria-label="Title" />
        <button /* @uxid examples/server-components/src/app/action-rewrite/page::ActionRewritePage.button */ type="submit">Add</button>
      </form>
    </section>
  );
}
