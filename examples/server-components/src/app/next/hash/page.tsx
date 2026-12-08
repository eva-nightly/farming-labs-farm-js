import { Link } from "@farm.js/core/client";

// A link to an element further down the page.
// @uxid examples/server-components/src/app/next/hash/page::HashPage
export default function HashPage() {
  return (
    <section>
      <h1>Hash</h1>
      <Link /* @uxid examples/server-components/src/app/next/hash/page::HashPage.link */ href="/next/hash#bottom">To the bottom</Link>
      <div style={{ height: "3000px" }} />
      <p id="bottom" data-testid="bottom">
        Bottom
      </p>
      <a /* @uxid examples/server-components/src/app/next/hash/page::HashPage.link-2 */ href="#">Back to top</a>
    </section>
  );
}
