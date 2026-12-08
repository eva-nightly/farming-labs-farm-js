"use client";
import { useState } from "react";
import { createPortal } from "react-dom";

// @uxid examples/server-components/src/components/battle/portal::PortalDialog
export function PortalDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button /* @uxid examples/server-components/src/components/battle/portal::PortalDialog.button */ type="button" onClick={() => setOpen(true)}>
        Open dialog
      </button>
      {open
        ? createPortal(
            <div /* @uxid examples/server-components/src/components/battle/portal::PortalDialog.div */ role="dialog" aria-label="Battle dialog">
              <p>Portal content</p>
              <button /* @uxid examples/server-components/src/components/battle/portal::PortalDialog.button-2 */ type="button" onClick={() => setOpen(false)}>
                Close dialog
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
