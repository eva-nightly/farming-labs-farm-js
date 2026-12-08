"use client";
import { atom, useAtom } from "jotai";

const countAtom = atom(0);

// @uxid examples/server-components/src/components/compat/jotai-counter::AtomCounter
export function AtomCounter({ name }: { name: string }) {
  const [count, setCount] = useAtom(countAtom);
  return (
    <button /* @uxid examples/server-components/src/components/compat/jotai-counter::AtomCounter.button */ type="button" data-testid={`atom-${name}`} onClick={() => setCount(count + 1)}>
      {`${name} atom: ${count}`}
    </button>
  );
}
