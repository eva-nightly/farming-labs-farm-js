import { Link } from "@farm.js/core/client";

// @uxid examples/server-components/src/app/next/target/page::TargetPage
export default function TargetPage() {
  return (
    <section>
      <h1>Redirect target</h1>
      <Link /* @uxid examples/server-components/src/app/next/target/page::TargetPage.link */ href="/next">Back to behaviors</Link>
    </section>
  );
}
