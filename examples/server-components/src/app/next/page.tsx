import { Link } from "@farm.js/core/client";

// Behaviors Next.js's App Router tests check (test/e2e/app-dir): links for client navigations.
// @uxid examples/server-components/src/app/next/page::NextBehaviors
export default function NextBehaviors() {
  return (
    <section>
      <h1>Next behaviors</h1>
      <ul>
        <li>
          <Link /* @uxid examples/server-components/src/app/next/page::NextBehaviors.link */ href="/next/not-found-page">To not found</Link>
        </li>
        <li>
          <Link /* @uxid examples/server-components/src/app/next/page::NextBehaviors.link-2 */ href="/next/redirect">To redirect</Link>
        </li>
        <li>
          <Link /* @uxid examples/server-components/src/app/next/page::NextBehaviors.link-3 */ href="/next/broken">To broken</Link>
        </li>
        <li>
          <Link /* @uxid examples/server-components/src/app/next/page::NextBehaviors.link-4 */ href="/next/target">To target</Link>
        </li>
        <li>
          <Link /* @uxid examples/server-components/src/app/next/page::NextBehaviors.link-5 */ href="/next/query?name=%E4%BD%A0%E5%A5%BD">To unicode query</Link>
        </li>
      </ul>
    </section>
  );
}
