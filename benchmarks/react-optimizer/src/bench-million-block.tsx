import { useState } from "react";
import { block, For } from "million/react";
import { buildRows, type Row } from "./workload";

// @uxid benchmarks/react-optimizer/src/bench-million-block::RowView
function RowView(props: { index: number; row: Row; selected: number }) {
  const { index, row, selected } = props;
  return (
    <div className={index === selected % 1_000 ? "row selected" : "row"} data-row-id={row.id}>
      <span>{row.id}</span>
      <strong>{row.label}</strong>
      <input /* @uxid benchmarks/react-optimizer/src/bench-million-block::RowView.input */ aria-label={`Draft for row ${row.id}`} />
    </div>
  );
}

const MillionRow = block(RowView);

// @uxid benchmarks/react-optimizer/src/bench-million-block::Bench
export function Bench() {
  const [rows, setRows] = useState<Row[]>([]);
  const [selected, setSelected] = useState(0);

  const create = () => setRows(buildRows(1_000));
  const update = () =>
    setRows((current) =>
      current.map((row, index) =>
        index % 10 === 0 ? { id: row.id, label: `${row.label} !!!` } : row,
      ),
    );
  const select = () => setSelected((current) => current + 1);
  const swap = () =>
    setRows((current) => {
      if (current.length < 999) return current;
      const copy = current.slice();
      const first = copy[1];
      copy[1] = copy[998];
      copy[998] = first;
      return copy;
    });
  const append = () => setRows((current) => [...current, ...buildRows(100)]);
  const remove = () => setRows((current) => current.filter((_, index) => index % 10 !== 0));
  const clear = () => setRows([]);

  return (
    <main data-bench-root="ready">
      <div className="controls">
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button */ id="create" onClick={create} type="button">
          Create 1,000 rows
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-2 */ id="update" onClick={update} type="button">
          Update every 10th
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-3 */ id="select" onClick={select} type="button">
          Select next
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-4 */ id="swap" onClick={swap} type="button">
          Swap rows
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-5 */ id="append" onClick={append} type="button">
          Append 100 rows
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-6 */ id="remove" onClick={remove} type="button">
          Remove every 10th
        </button>
        <button /* @uxid benchmarks/react-optimizer/src/bench-million-block::Bench-2.button-7 */ id="clear" onClick={clear} type="button">
          Clear
        </button>
      </div>
      <p data-row-count={rows.length}>
        {rows.length} rows, selection tick {selected}
      </p>
      <For each={rows} as="div" id="rows">
        {(row, index) => <MillionRow index={index} key={row.id} row={row} selected={selected} />}
      </For>
    </main>
  );
}
