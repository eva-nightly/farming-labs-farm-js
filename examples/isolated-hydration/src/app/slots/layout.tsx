import type { ReactNode } from "react";

// @uxid examples/isolated-hydration/src/app/slots/layout::SlotsLayout
export default function SlotsLayout({
  children,
  panel,
}: {
  children: ReactNode;
  panel?: ReactNode;
}) {
  return (
    <section data-testid="slots-layout">
      {children}
      <aside data-testid="slot-host">{panel}</aside>
    </section>
  );
}
