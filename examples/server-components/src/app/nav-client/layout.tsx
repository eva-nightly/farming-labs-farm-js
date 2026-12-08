import type { ReactNode } from "react";
import { Link } from "@farm.js/core/client";
import { Counter } from "../../components/counter";

// @uxid examples/server-components/src/app/nav-client/layout::NavClientLayout
export default function NavClientLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Counter start={0} label="Client layout clicks" />
      <Link /* @uxid examples/server-components/src/app/nav-client/layout::NavClientLayout.link */ href="/nav-client/b">Server page</Link>
      {children}
    </div>
  );
}
