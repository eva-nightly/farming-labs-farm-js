import { Suspense, type ReactNode } from "react";
import { Counter } from "../../components/counter";
import { getLayoutCount } from "../../server/layout-count";

// @uxid examples/server-components/src/app/action-layout/layout::LayoutNote
async function LayoutNote() {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return <p data-testid="layout-streamed">Streamed note</p>;
}

// @uxid examples/server-components/src/app/action-layout/layout::ActionLayout
export default function ActionLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <p data-testid="layout-count">Layout count: {getLayoutCount()}</p>
      <input /* @uxid examples/server-components/src/app/action-layout/layout::ActionLayout.input */ aria-label="Layout note" />
      <Counter start={0} label="Layout clicks" />
      <Suspense fallback={<p>Loading note</p>}>
        <LayoutNote />
      </Suspense>
      {children}
    </div>
  );
}
