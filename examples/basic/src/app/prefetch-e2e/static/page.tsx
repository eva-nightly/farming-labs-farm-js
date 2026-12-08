import { Link } from "@farm.js/core/client";

// No client component here, so this page never hydrates: each Link is server HTML that the
// router prefetches from the mode Link writes into it.
// @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage
export default function StaticPrefetchPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-bold">Link prefetch without hydration</h1>
      <nav className="flex flex-col gap-2">
        <Link /* @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage.link */ href="/about?static=intent" prefetch="intent" data-testid="static-intent">
          Intent
        </Link>
        <Link /* @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage.link-2 */ href="/about?static=none" prefetch="none" data-testid="static-none">
          None
        </Link>
        <Link /* @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage.link-3 */ href="/about?static=render" prefetch="render" data-testid="static-render">
          Render
        </Link>
        <Link /* @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage.link-4 */ href="/" prefetch="none" data-testid="static-home">
          Home
        </Link>
      </nav>
      <div style={{ height: "200vh" }} />
      <Link /* @uxid examples/basic/src/app/prefetch-e2e/static/page::StaticPrefetchPage.link-5 */ href="/about?static=viewport" prefetch="viewport" data-testid="static-viewport">
        Viewport
      </Link>
    </main>
  );
}
