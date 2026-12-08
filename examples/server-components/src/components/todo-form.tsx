"use client";

// A client component that receives a server action as a prop.
// @uxid examples/server-components/src/components/todo-form::TodoForm
export function TodoForm({ action }: { action: (formData: FormData) => Promise<void> }) {
  return (
    <form /* @uxid examples/server-components/src/components/todo-form::TodoForm.form */ action={action}>
      <input /* @uxid examples/server-components/src/components/todo-form::TodoForm.title */ name="title" aria-label="Item" />
      <button /* @uxid examples/server-components/src/components/todo-form::TodoForm.button */ type="submit">Add item</button>
    </form>
  );
}
