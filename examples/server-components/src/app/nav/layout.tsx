import type { ReactNode } from "react";
import { Link } from "@farm.js/core/client";
import { Counter } from "../../components/counter";

// @uxid examples/server-components/src/app/nav/layout::NavLayout
export default function NavLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Counter start={0} label="Layout clicks" />
      <Link /* @uxid examples/server-components/src/app/nav/layout::NavLayout.link */ href="/nav/a">Page A</Link> <Link /* @uxid examples/server-components/src/app/nav/layout::NavLayout.link-2 */ href="/nav/b">Page B</Link>
      {children}
    </div>
  );
}
