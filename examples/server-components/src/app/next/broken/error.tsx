"use client";
import { Link } from "@farm.js/core/client";

// @uxid examples/server-components/src/app/next/broken/error::BrokenError
export default function BrokenError() {
  return (
    <section>
      <h1>Something broke</h1>
      <p data-testid="error-boundary">The page failed to render.</p>
      <Link /* @uxid examples/server-components/src/app/next/broken/error::BrokenError.link */ href="/next/target">Leave the broken page</Link>
    </section>
  );
}
