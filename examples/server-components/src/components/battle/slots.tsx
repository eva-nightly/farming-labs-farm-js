"use client";
import { useState, type ReactNode } from "react";

// @uxid examples/server-components/src/components/battle/slots::Tabs
export function Tabs({ header, panels }: { header: ReactNode; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div data-testid="tabs-header">{header}</div>
      {panels.map((_, index) => (
        <button /* @uxid examples/server-components/src/components/battle/slots::Tabs.button */ key={index} type="button" onClick={() => setActive(index)}>
          {`Tab ${index + 1}`}
        </button>
      ))}
      <div data-testid="tabs-panel">{panels[active]}</div>
    </div>
  );
}
