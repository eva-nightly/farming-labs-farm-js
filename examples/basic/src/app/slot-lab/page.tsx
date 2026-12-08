"use client";

import { Link } from "@farm.js/core/client";
import { useState } from "react";

// @uxid examples/basic/src/app/slot-lab/page::SlotLabPage
export default function SlotLabPage() {
  const [count, setCount] = useState(0);

  return (
    <section className="grid gap-4">
      <p data-testid="slot-background">Persistent slot background</p>
      <button /* @uxid examples/basic/src/app/slot-lab/page::SlotLabPage.button */ type="button" onClick={() => setCount((value) => value + 1)}>
        Background count: {count}
      </button>
      <Link /* @uxid examples/basic/src/app/slot-lab/page::SlotLabPage.link */ href="/slot-lab/photo/42" data-testid="open-intercepted-photo">
        Open photo 42
      </Link>
    </section>
  );
}
