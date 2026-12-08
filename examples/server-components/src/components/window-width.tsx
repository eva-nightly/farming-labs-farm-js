"use client";
import { useEffect, useState } from "react";

// @uxid examples/server-components/src/components/window-width::WindowWidth
export function WindowWidth() {
  const [width, setWidth] = useState<number | null>(null);
  useEffect(() => setWidth(window.innerWidth), []);
  return <p data-testid="window-width">{width === null ? "Measuring" : `Width ${width}`}</p>;
}
