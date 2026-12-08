import * as Parts from "../../../components/namespace";

// Client components used through a namespace import.
// @uxid examples/server-components/src/app/next/namespace/page::NamespacePage
export default function NamespacePage() {
  return (
    <section>
      <h1>Namespace</h1>
      <Parts.Badge label="namespaced" />
    </section>
  );
}
