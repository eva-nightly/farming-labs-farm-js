// @uxid examples/stripe-integration/src/app/cancel/page::CancelPage
export default function CancelPage() {
  return (
    <main className="page-shell">
      <section className="card form-card">
        <span className="eyebrow">Checkout Cancelled</span>
        <h1>No charge was completed</h1>
        <p>
          Stripe redirected back to the cancel page. You can return home and start a
          different checkout session at any time.
        </p>
        <div className="action-row">
          <a /* @uxid examples/stripe-integration/src/app/cancel/page::CancelPage-3.link */ className="primary-link" href="/">
            Return Home
          </a>
          <a /* @uxid examples/stripe-integration/src/app/cancel/page::CancelPage-3.link-2 */ className="secondary-link" href="/success?portal=1">
            Preview Success Layout
          </a>
        </div>
      </section>
    </main>
  );
}
