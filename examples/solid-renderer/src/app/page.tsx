import { GreetingPanel } from "../features/greeting/greeting-panel";

// @uxid examples/solid-renderer/src/app/page::HomePage
export default function HomePage() {
  return (
    <main class="page-shell">
      <section class="hero">
        <div class="eyebrow">
          <span>00</span>
          <span>FARMJS / Solid renderer</span>
        </div>

        <h1>
          Solid UI. <span>FARMJS server.</span>
        </h1>

        <GreetingPanel />

        <nav class="links" aria-label="Project resources">
          <a /* @uxid examples/solid-renderer/src/app/page::HomePage-20.link */ href="https://farmjs.dev">Docs</a>
          <span aria-hidden="true">/</span>
          <a /* @uxid examples/solid-renderer/src/app/page::HomePage-20.link-2 */ href="https://github.com/farming-labs/farm.js">GitHub</a>
        </nav>
      </section>
    </main>
  );
}
