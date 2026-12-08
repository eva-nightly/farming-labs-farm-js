import React, { useState } from "react";
import { createRoot } from "react-dom/client";

// @uxid packages/farm-react/fixtures/runtime-size/keyed-identity-filter::SelectableRows
export function SelectableRows() {
  const [rows, setRows] = useState([{ id: "a" }, { id: "b" }]);
  const [selected, setSelected] = useState("a");
  return (
    <main>
      <ul>
        {rows.map((row) => (
          <li key={row.id} data-selected={selected === row.id}>
            <button /* @uxid packages/farm-react/fixtures/runtime-size/keyed-identity-filter::SelectableRows.button */ onClick={() => setSelected(row.id)}>Select {row.id}</button>
            <button /* @uxid packages/farm-react/fixtures/runtime-size/keyed-identity-filter::SelectableRows.button-2 */
              onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.body).render(<SelectableRows />);
