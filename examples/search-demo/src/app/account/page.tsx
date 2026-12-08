export const dynamic = "force-static";
export const metadata = {
  title: "Account",
  description: "An intentionally excluded static page.",
};

// @uxid examples/search-demo/src/app/account/page::AccountPage
export default function AccountPage() {
  return (
    <main className="article">
      <p className="eyebrow">Excluded route</p>
      <h1>Billing settings</h1>
      <p>This static page proves that route exclusions keep selected content out of the index.</p>
      <a /* @uxid examples/search-demo/src/app/account/page::AccountPage-2.link */ className="back-link" href="/">← Back to search</a>
    </main>
  );
}
