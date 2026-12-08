import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// @uxid packages/farm-react/fixtures/runtime-size/keyed-identity::IdentityRows
export function IdentityRows() {
  const [rows, _setRows] = useState([{ id: "a" }, { id: "b" }]);
  const [selected, setSelected] = useState("a");
  return (
    <main>
      <ul>
        {rows.map((row) => (
          <li /* @uxid packages/farm-react/fixtures/runtime-size/keyed-identity::IdentityRows.li */ key={row.id} data-selected={selected === row.id} onClick={() => setSelected(row.id)}>
            {row.id}
          </li>
        ))}
      </ul>
    </main>
  );
}
createRoot(document.body).render(<IdentityRows />);
