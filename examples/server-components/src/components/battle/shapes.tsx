"use client";
import {
  Component,
  Suspense,
  forwardRef,
  lazy,
  memo,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";

// @uxid examples/server-components/src/components/battle/shapes::MemoCounter
export const MemoCounter = memo(function MemoCounter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button /* @uxid examples/server-components/src/components/battle/shapes::MemoCounter.button */ type="button" data-testid="memo" onClick={() => setCount(count + 1)}>
      {`${label}: ${count}`}
    </button>
  );
});

// @uxid examples/server-components/src/components/battle/shapes::RefInput
export const RefInput = forwardRef<HTMLInputElement, { placeholder: string }>(function RefInput(
  { placeholder },
  ref,
) {
  const [value, setValue] = useState("");
  return (
    <label /* @uxid examples/server-components/src/components/battle/shapes::RefInput.label */>
      Ref field
      <input /* @uxid examples/server-components/src/components/battle/shapes::RefInput.input */ ref={ref} placeholder={placeholder} value={value} onChange={(event) => setValue(event.target.value)} />
      <span data-testid="ref-echo">{value}</span>
    </label>
  );
});

// @uxid examples/server-components/src/components/battle/shapes::ClassCounter
export class ClassCounter extends Component<{ start: number }, { count: number }> {
  state = { count: this.props.start };
  render() {
    return (
      <button /* @uxid examples/server-components/src/components/battle/shapes::ClassCounter.button */ type="button" data-testid="class" onClick={() => this.setState(({ count }) => ({ count: count + 1 }))}>
        {`class: ${this.state.count}`}
      </button>
    );
  }
}

const LazyPanel = lazy(() => import("./shapes-lazy"));

// @uxid examples/server-components/src/components/battle/shapes::LazyBox
export function LazyBox() {
  return (
    <Suspense fallback={<p data-testid="lazy">loading</p>}>
      <LazyPanel />
    </Suspense>
  );
}

// Renders nothing on the server and in the first client render, then shows up after hydration.
// @uxid examples/server-components/src/components/battle/shapes::AppearsAfterHydration
export function AppearsAfterHydration() {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(true), []);
  return shown ? <p data-testid="appears">hydrated</p> : null;
}

// @uxid examples/server-components/src/components/battle/shapes::FragmentRoot
export function FragmentRoot() {
  const [count, setCount] = useState(0);
  return (
    <>
      <span data-testid="fragment-text">{`fragment ${count}`}</span>
      <button /* @uxid examples/server-components/src/components/battle/shapes::FragmentRoot.button */ type="button" data-testid="fragment" onClick={() => setCount(count + 1)}>
        add
      </button>
    </>
  );
}

export function StringRoot({ text }: { text: string }) {
  return text;
}

// @uxid examples/server-components/src/components/battle/shapes::Tricky
export function Tricky({ text }: { text: string }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <p data-testid="tricky" data-hydrated={String(hydrated)}>
      {text}
    </p>
  );
}

// @uxid examples/server-components/src/components/battle/shapes::MetaSetter
export function MetaSetter({ name }: { name: string }) {
  const [count, setCount] = useState(0);
  return (
    <>
      <meta name={name} content={`count ${count}`} />
      <button /* @uxid examples/server-components/src/components/battle/shapes::MetaSetter.button */ type="button" data-testid="meta" onClick={() => setCount(count + 1)}>
        recount
      </button>
    </>
  );
}

let storeValue = "client";
const subscribe = () => () => {};
// @uxid examples/server-components/src/components/battle/shapes::StoreReader
export function StoreReader() {
  const value = useSyncExternalStore(
    subscribe,
    () => storeValue,
    () => "server",
  );
  return <p data-testid="store">{value}</p>;
}

// @uxid examples/server-components/src/components/battle/shapes::TransitionAction
export function TransitionAction({ action }: { action: (name: string) => Promise<string> }) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState("");
  const clicks = useRef(0);
  return (
    <div>
      <button /* @uxid examples/server-components/src/components/battle/shapes::TransitionAction.button */
        type="button"
        data-testid="transition"
        onClick={() =>
          startTransition(async () => {
            clicks.current += 1;
            setResult(await action(`call ${clicks.current}`));
          })
        }
      >
        run
      </button>
      <p data-testid="transition-state">{pending ? "pending" : result || "idle"}</p>
    </div>
  );
}
