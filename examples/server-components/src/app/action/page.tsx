import { listTodos } from "../../server/todos";
import { addTodo } from "./actions";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/action/page::ActionPage
export default function ActionPage() {
  return (
    <section>
      <h1>Action</h1>
      <ul data-testid="todos">
        {listTodos().map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
      <form /* @uxid examples/server-components/src/app/action/page::ActionPage.form */ action={addTodo}>
        <input /* @uxid examples/server-components/src/app/action/page::ActionPage.title */ name="title" aria-label="Title" />
        <button /* @uxid examples/server-components/src/app/action/page::ActionPage.button */ type="submit">Add</button>
      </form>
    </section>
  );
}
