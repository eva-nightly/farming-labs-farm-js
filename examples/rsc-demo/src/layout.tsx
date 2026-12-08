// Root layout - Server Component (default)
// This wraps all pages and provides common structure

import React from "react";

export const metadata = {
  title: "Farm.js RSC Demo",
  description: "React Server Components demo with Farm.js",
};

// @uxid examples/rsc-demo/src/layout::RootLayout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-8">
            <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link */ href="/" className="text-xl font-bold text-emerald-400">
              🌾 Farm.js RSC
            </a>
            <div className="flex gap-4">
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-2 */
                href="/"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Home
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-3 */
                href="/about"
                className="text-slate-300 hover:text-white transition-colors"
              >
                About
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-4 */
                href="/counter"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Counter
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-5 */
                href="/form"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Form
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-6 */
                href="/server-fn-middleware"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Middleware
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-7 */
                href="/server-query"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Queries
              </a>
              <a /* @uxid examples/rsc-demo/src/layout::RootLayout-27.link-8 */
                href="/static-content"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Optimized
              </a>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
