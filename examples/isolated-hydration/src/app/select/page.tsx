import { OptionIsland } from "../../components/option-island";

// @uxid examples/isolated-hydration/src/app/select/page::SelectPage
export default function SelectPage() {
  return (
    <main>
      <h1 data-testid="select-title">Island in select context</h1>
      <select /* @uxid examples/isolated-hydration/src/app/select/page::SelectPage.select */ data-testid="select" defaultValue="alpha">
        <OptionIsland />
      </select>
    </main>
  );
}
