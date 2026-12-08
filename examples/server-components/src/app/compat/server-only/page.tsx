import { readSecret } from "../../../server/compat-secret";

// @uxid examples/server-components/src/app/compat/server-only/page::ServerOnlyPage
export default function ServerOnlyPage() {
  return (
    <section>
      <h1>server-only</h1>
      <p data-testid="secret-length">{`secret length ${readSecret().length}`}</p>
    </section>
  );
}
