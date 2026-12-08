// @uxid examples/autumn-integration/src/app/cancel/page::CancelPage
export default function CancelPage() {
  return (
    <main className="page-shell">
      <section className="card form-card">
        <span className="eyebrow">Checkout Cancelled</span>
        <h1>No charge was completed</h1>
        <p>
          Autumn redirected back to the cancel page. You can return home and start a
          different checkout session at any time.
        </p>
        <div className="action-row">
          <a /* @uxid examples/autumn-integration/src/app/cancel/page::CancelPage.link */ className="primary-link" href="/dashboard">
            Return to Dashboard
          </a>
          <a /* @uxid examples/autumn-integration/src/app/cancel/page::CancelPage.link-2 */ className="secondary-link" href="/sign-in">
            Sign In Again
          </a>
        </div>
      </section>
    </main>
  );
}
