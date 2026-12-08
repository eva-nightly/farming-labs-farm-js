import { RoundTripView } from "./round-trip-view";

// @uxid examples/server-components/src/app/wire/round-trip/page::RoundTripPage
export default function RoundTripPage() {
  const prefix = "hello";
  return (
    <section>
      <h1>Round trip</h1>
      <RoundTripView
        greet={async (...names: string[]) => {
          "use server";
          return [prefix, ...names].join(" ");
        }}
      />
    </section>
  );
}
