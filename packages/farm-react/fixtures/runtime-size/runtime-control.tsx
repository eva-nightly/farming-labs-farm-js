import React from "react";
import { createRoot } from "react-dom/client";

// @uxid packages/farm-react/fixtures/runtime-size/runtime-control::Counter
function Counter() {
  return <button /* @uxid packages/farm-react/fixtures/runtime-size/runtime-control::Counter-6.button */>Count: 0</button>;
}

createRoot(document.body).render(<Counter />);
