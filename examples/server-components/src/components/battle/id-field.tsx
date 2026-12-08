"use client";
import { useEffect, useId, useState } from "react";

// @uxid examples/server-components/src/components/battle/id-field::IdField
export function IdField({ label }: { label: string }) {
  const id = useId();
  const [value, setValue] = useState("");
  // The id React uses after hydration, which effects and later renders see.
  const [clientId, setClientId] = useState("");
  useEffect(() => setClientId(id), [id]);
  return (
    <p>
      <label /* @uxid examples/server-components/src/components/battle/id-field::IdField.label */ htmlFor={id}>{label}</label>
      <input /* @uxid examples/server-components/src/components/battle/id-field::IdField.input */ id={id} value={value} onChange={(event) => setValue(event.target.value)} />
      <output data-testid={`echo-${label}`}>{value}</output>
      <output data-testid={`id-${label}`}>{clientId}</output>
    </p>
  );
}
