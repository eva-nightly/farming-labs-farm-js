"use client";
import { use, useState } from "react";
import { Words } from "../../../components/wire/words";
import { launch } from "./actions";

// @uxid examples/server-components/src/app/wire/stream-result/launcher::Status
function Status({ status }: { status: Promise<string> }) {
  return <p data-testid="launch-status">{use(status)}</p>;
}

// @uxid examples/server-components/src/app/wire/stream-result/launcher::Launcher
export function Launcher() {
  const [result, setResult] = useState<Awaited<ReturnType<typeof launch>> | null>(null);
  return (
    <div>
      <button /* @uxid examples/server-components/src/app/wire/stream-result/launcher::Launcher.button */ type="button" onClick={async () => setResult(await launch())}>
        Launch
      </button>
      {result ? <Words label="countdown" words={result.countdown} /> : null}
      {result ? <Status status={result.status} /> : null}
    </div>
  );
}
