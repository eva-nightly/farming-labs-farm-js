import type { LayoutProps } from "@farm.js/core";
import "./globals.css";

export const metadata = {
  title: "Farm.js SSR/SSG Demo",
  description: "Demonstrating SSR and SSG capabilities in Farm.js",
};

// @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  // Layout renders body content only - the SSR wrapper handles html/head/body
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link */ href="/" className="text-xl font-bold text-green-600">
              Farm.js SSR/SSG Demo
            </a>
            <div className="flex gap-4 flex-wrap">
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-2 */ href="/" className="text-gray-600 hover:text-green-600">
                Home (SSR)
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-3 */ href="/about" className="text-gray-600 hover:text-green-600">
                About (SSG)
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-4 */ href="/team" className="text-gray-600 hover:text-green-600">
                Team (SSG)
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-5 */ href="/products" className="text-gray-600 hover:text-green-600">
                Products (ISR)
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-6 */ href="/dashboard" className="text-gray-600 hover:text-green-600">
                Dashboard
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-7 */ href="/blog/hello-world" className="text-gray-600 hover:text-green-600">
                Blog
              </a>
              <a /* @uxid examples/ssr-ssg-demo/src/app/layout::RootLayout-32.link-8 */ href="/api-demo" className="text-gray-600 hover:text-green-600">
                API Demo
              </a>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
