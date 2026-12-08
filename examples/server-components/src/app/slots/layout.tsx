import type { ReactNode } from "react";

// @uxid examples/server-components/src/app/slots/layout::SlotsLayout
export default function SlotsLayout({
  children,
  panel,
}: {
  children: ReactNode;
  panel?: ReactNode;
}) {
  return (
    <section>
      {children}
      <aside data-testid="slot-host">{panel}</aside>
    </section>
  );
}
