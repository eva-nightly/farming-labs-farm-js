import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// @uxid packages/farm-react/fixtures/runtime-size/keyed-map-lookup::LookupRows
export function LookupRows() {
  const [rows, _setRows] = useState([{ id: "a" }, { id: "b" }]);
  const [lookup, setLookup] = useState(new Map([["a", "ready"]]));
  return (
    <main>
      <ul>
        {rows.map((row) => (
          <li /* @uxid packages/farm-react/fixtures/runtime-size/keyed-map-lookup::LookupRows.li */
            key={row.id}
            data-value={lookup.get(row.id)}
            onClick={() => setLookup(new Map([[row.id, "ready"]]))}
          >
            {row.id}
          </li>
        ))}
      </ul>
    </main>
  );
}
createRoot(document.body).render(<LookupRows />);
