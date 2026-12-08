import { ThemeLabel } from "../../components/theme";

// @uxid examples/server-components/src/app/context/page::ContextPage
export default function ContextPage() {
  return (
    <section>
      <h1>Context</h1>
      <article>
        <p>Static server text between the provider and its consumer.</p>
        <ThemeLabel />
      </article>
    </section>
  );
}
