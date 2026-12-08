"use client";
import { useState } from "react";
import styles from "./styled.module.css";

// @uxid examples/server-components/src/components/battle/styled::StyledToggle
export function StyledToggle() {
  const [on, setOn] = useState(false);
  return (
    <button /* @uxid examples/server-components/src/components/battle/styled::StyledToggle.button */ type="button" className={styles.toggle} data-testid="styled-toggle" onClick={() => setOn(!on)}>
      {on ? "styled on" : "styled off"}
    </button>
  );
}
