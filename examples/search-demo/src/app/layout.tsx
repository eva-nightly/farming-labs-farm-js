import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: {
    default: "Farm Search",
    template: "%s · Farm Search",
  },
  description: "A build-time static search demo for Farm.js.",
};

// @uxid examples/search-demo/src/app/layout::Layout
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header" data-pagefind-ignore="all">
        <a /* @uxid examples/search-demo/src/app/layout::Layout-15.link */ className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Farm Search</span>
        </a>
        <nav aria-label="Primary navigation">
          <a /* @uxid examples/search-demo/src/app/layout::Layout-15.link-2 */ href="/guides/server-functions">Server functions</a>
          <a /* @uxid examples/search-demo/src/app/layout::Layout-15.link-3 */ href="/guides/routing">Routing</a>
          <a /* @uxid examples/search-demo/src/app/layout::Layout-15.link-4 */ href="/guides/compiler">Compiler</a>
        </nav>
      </header>
      {children}
      <footer data-pagefind-ignore="all">
        Static, self-hosted, and rebuilt with the site.
      </footer>
    </div>
  );
}
