import { Link } from "@farm.js/core/client";
import { ThemeLabel } from "../../../../components/theme";
import { WaitList } from "../../../../components/wait-list";

const entries = Array.from({ length: 40 }, (_, index) => `Waiting entry ${index}`);

// Pages of a layout that hydrates as one root once clicked: nothing here needs it at load.
// @uxid examples/server-components/src/app/context/wait/[item]/page::ContextWaitPage
export default async function ContextWaitPage({
  params,
}: {
  params: { item: string } | Promise<{ item: string }>;
}) {
  const { item } = await params;
  return (
    <section>
      <h1>{`Waiting ${item}`}</h1>
      {/* Only a browser without JavaScript loads this; a client navigation leaves it inert. */}
      <noscript>
        <img src={`/noscript-pixel/wait-${item}`} alt="" />
      </noscript>
      <ThemeLabel />
      <WaitList entries={entries} />
      <Link /* @uxid examples/server-components/src/app/context/wait/[item]/page::ContextWaitPage.link */ href={item === "a" ? "/context/wait/b" : "/context/wait/a"} data-next>
        Next item
      </Link>
    </section>
  );
}
