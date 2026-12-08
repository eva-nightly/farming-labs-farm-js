import { ProductQueries } from "../../components/server-fns";

export const metadata = { title: "Contract server queries" };

// @uxid examples/server-components/src/app/server-query/page::ServerQueryPage
export default function ServerQueryPage() {
  return (
    <section>
      <h1>Server queries</h1>
      <ProductQueries />
    </section>
  );
}
