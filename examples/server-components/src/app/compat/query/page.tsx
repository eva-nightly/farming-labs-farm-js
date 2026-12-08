import { QueryCount, QueryProvider } from "../../../components/compat/query-client";

// @uxid examples/server-components/src/app/compat/query/page::ServerBlock
async function ServerBlock() {
  await Promise.resolve();
  return (
    <article>
      <p>Server block between the provider and the query.</p>
      <QueryCount />
    </article>
  );
}

// @uxid examples/server-components/src/app/compat/query/page::QueryPage
export default function QueryPage() {
  return (
    <section>
      <h1>TanStack Query</h1>
      <QueryProvider>
        <ServerBlock />
      </QueryProvider>
    </section>
  );
}
