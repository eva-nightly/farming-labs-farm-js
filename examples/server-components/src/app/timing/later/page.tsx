import { Link } from "@farm.js/core/client";
import { InteractionIsland } from "../../../components/timing/interaction";
import { VisibleIsland } from "../../../components/timing/visible";

// Every island here hydrates later, so in islands mode the page starts with the boot entry and
// loads the client runtime when one is due, or when a link is about to be followed.
// @uxid examples/server-components/src/app/timing/later/page::TimingLaterPage
export default function TimingLaterPage() {
  return (
    <section>
      <h1>Timing later</h1>
      <InteractionIsland />
      <p>
        <Link /* @uxid examples/server-components/src/app/timing/later/page::TimingLaterPage.link */ href="/timing">To timing</Link>
      </p>
      <div style={{ height: "300vh" }} />
      <VisibleIsland />
    </section>
  );
}
