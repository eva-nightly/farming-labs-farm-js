// The app's not-found page: for notFound() and for URLs that match no route.
// @uxid examples/server-components/src/app/not-found::NotFound
export default function NotFound() {
  return (
    <section>
      <h1>Not found</h1>
      <p data-testid="not-found">This page does not exist.</p>
    </section>
  );
}
