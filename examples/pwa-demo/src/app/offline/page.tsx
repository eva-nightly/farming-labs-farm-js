export const ssg = true;

// @uxid examples/pwa-demo/src/app/offline/page::OfflinePage
export default function OfflinePage() {
  return (
    <section className="card">
      <p className="eyebrow">Connection unavailable</p>
      <h1>You are offline.</h1>
      <p>The application shell is available. Reconnect to load fresh server data.</p>
      <a /* @uxid examples/pwa-demo/src/app/offline/page::OfflinePage.link */ href="/">Try the home page again</a>
    </section>
  );
}
