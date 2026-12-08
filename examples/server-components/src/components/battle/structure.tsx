"use client";
import { useState } from "react";

// @uxid examples/server-components/src/components/battle/structure::ClientItem
export function ClientItem({ label }: { label: string }) {
  const [done, setDone] = useState(false);
  return (
    <li>
      <button /* @uxid examples/server-components/src/components/battle/structure::ClientItem.button */ type="button" data-testid={`item-${label}`} onClick={() => setDone(!done)}>
        {`${label} ${done ? "done" : "open"}`}
      </button>
    </li>
  );
}

// @uxid examples/server-components/src/components/battle/structure::ClientRow
export function ClientRow({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>
        <button /* @uxid examples/server-components/src/components/battle/structure::ClientRow.button */ type="button" data-testid={`row-${label}`} onClick={() => setCount(count + 1)}>
          {`${label} ${count}`}
        </button>
      </td>
    </tr>
  );
}

// @uxid examples/server-components/src/components/battle/structure::ClientOption
export function ClientOption({ value }: { value: string }) {
  return <option /* @uxid examples/server-components/src/components/battle/structure::ClientOption.option */ value={value}>{value}</option>;
}

// @uxid examples/server-components/src/components/battle/structure::ClientShape
export function ClientShape() {
  const [big, setBig] = useState(false);
  return (
    <circle /* @uxid examples/server-components/src/components/battle/structure::ClientShape.circle */
      data-testid="shape"
      cx="10"
      cy="10"
      r={big ? 8 : 4}
      onClick={() => setBig(!big)}
      style={{ cursor: "pointer" }}
    />
  );
}
