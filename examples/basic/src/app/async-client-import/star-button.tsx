"use client";

import React, { useState } from "react";

// @uxid examples/basic/src/app/async-client-import/star-button::StarButton
export function StarButton({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  return (
    <button /* @uxid examples/basic/src/app/async-client-import/star-button::StarButton.button */ type="button" data-testid="star-button" onClick={() => setCount(count + 1)}>
      Stars: {count}
    </button>
  );
}
