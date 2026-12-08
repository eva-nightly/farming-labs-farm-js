import { ThemeName } from "../../../../components/compat/theme-label";

// @uxid examples/server-components/src/app/compat/layout-provider/two/page::ThemedPage
export default function ThemedPage() {
  return (
    <section>
      <h1>Themed page two</h1>
      <ThemeName />
    </section>
  );
}
