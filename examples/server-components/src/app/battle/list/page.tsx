import { Link } from "@farm.js/core/client";
import { Clicker } from "../../../components/battle/crash";

export const dynamic = "force-dynamic";

// @uxid examples/server-components/src/app/battle/list/page::ListPage
export default async function ListPage({ searchParams }: { searchParams: Promise<{ n?: string }> }) {
  const count = Math.min(Number((await searchParams).n ?? "3") || 3, 60);
  return (
    <section>
      <h1>{`List of ${count}`}</h1>
      <nav>
        <Link /* @uxid examples/server-components/src/app/battle/list/page::ListPage.link */ href="/battle/list?n=3">Three</Link> <Link /* @uxid examples/server-components/src/app/battle/list/page::ListPage.link-2 */ href="/battle/list?n=5">Five</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/battle/list/page::ListPage.link-3 */ href="/battle/list?n=40">Forty</Link>
      </nav>
      <ol>
        {Array.from({ length: count }, (_, index) => (
          <li key={index}>
            <Clicker name={`row-${index}`} />
          </li>
        ))}
      </ol>
    </section>
  );
}
