import { ThemeName } from "../../../../components/compat/theme-label";

// @uxid examples/server-components/src/app/compat/layout-provider/one/page::ThemedPage
export default function ThemedPage() {
  return (
    <section>
      <h1>Themed page one</h1>
      <ThemeName />
    </section>
  );
}
