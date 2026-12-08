"use client";

// @uxid examples/server-components/src/components/wire/picker::Picker
export function Picker({ onPick }: { onPick: () => void }) {
  return (
    <button /* @uxid examples/server-components/src/components/wire/picker::Picker-2.button */ type="button" onClick={onPick}>
      Pick
    </button>
  );
}
