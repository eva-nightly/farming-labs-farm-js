import React from 'react'
import type { PageProps, Metadata } from '@farm.js/core'
import { Link } from '@farm.js/core/client'
import type { ResolvedRouteHref } from '@farm.js/core/client'
import { FARM_VERSION } from '@farm.js/core/version'

// Note: This page uses Link components which require hydration
// SSG is better suited for pages without client-side interactivity
// export const prerender = true;

export const metadata: Metadata = {
  title: "Home | Farm.js",
  description: "A full-stack framework built on Vite with app-directory semantics",
  keywords: ["react", "vite", "meta-framework", "ssr", "farm.js"],
};

// @uxid examples/basic/src/app/page::HomePage
export default function HomePage({ params, searchParams }: PageProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Welcome to Farm.js v{FARM_VERSION}
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A full-stack framework built on Vite with app-directory semantics
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          icon="⚡"
          title="Blazing Fast"
          description="Built on Vite for instant HMR and lightning-fast builds"
        />
        <FeatureCard
          icon="⚛️"
          title="React Server Components"
          description="Full RSC support with streaming SSR"
        />
        <FeatureCard
          icon="🎯"
          title="Next.js-like API"
          description="Familiar file-based routing and app directory"
        />
        <FeatureCard
          icon="📦"
          title="Zero Config"
          description="Works out of the box with sensible defaults"
        />
        <FeatureCard
          icon="🎨"
          title="Tailwind CSS"
          description="Built-in Tailwind support for beautiful UIs"
        />
        <FeatureCard
          icon="🧪"
          title="Type Safe"
          description="Full TypeScript support throughout"
        />
        <FeatureCard /* @uxid examples/basic/src/app/page::HomePage-3.featurecard */
          icon="🚀"
          title="API Routes"
          description="Type-safe API endpoints with better-call"
          href="/api-demo"
        />
        <FeatureCard /* @uxid examples/basic/src/app/page::HomePage-3.featurecard-2 */
          icon="🗄️"
          title="Storage Clients"
          description="Programmatic storage helpers for sqlite, redis, postgres, mysql, s3, and more"
          href="/storage-demo"
        />
        <FeatureCard /* @uxid examples/basic/src/app/page::HomePage-3.featurecard-3 */
          icon="🗃️"
          title="Global Store"
          description="Built-in global client store with direct field subscriptions"
          href="/store-e2e"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">📊 Request Information</h3>
        <p className="text-sm text-gray-600 mb-3">
          PageProps received by this component:
        </p>
        <pre className="bg-gray-50 p-4 rounded-md text-sm overflow-auto border border-gray-200">
          {JSON.stringify({ params, searchParams }, null, 2)}
        </pre>
        <p className="text-xs text-gray-500 mt-3">
          Try adding query params: <Link /* @uxid examples/basic/src/app/page::HomePage-3.link */ href="/?name=John&framework=Farm.js" className="text-blue-600 hover:underline">/?name=John&framework=Farm.js</Link>
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-semibold mb-2 text-gray-900">🚀 Quick Links</h3>
        <div className="flex flex-wrap gap-3">
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-2 */ href="/about" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            About Page
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-3 */ href="/contact" className="inline-flex items-center px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
            Contact
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-4 */ href="/users/123?tab=profile" className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
            Dynamic Route Demo
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-5 */ href="/api-demo" className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            API Demo (Server)
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-6 */ href="/api-demo-client" className="inline-flex items-center px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition-colors">
            API Demo (Client)
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-7 */ href="/api-demo-client-advanced" className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
            API Client Advanced
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-8 */ href="/storage-demo" className="inline-flex items-center px-4 py-2 bg-slate-800 text-white rounded-md hover:bg-slate-900 transition-colors">
            Storage Demo
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-9 */ href="/query-demo" className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors">
            Query State Demo
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-10 */ href="/store-e2e" className="inline-flex items-center px-4 py-2 bg-slate-800 text-white rounded-md hover:bg-slate-900 transition-colors">
            Global Store Demo
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-11 */ href="/boundaries/loading" className="inline-flex items-center px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors">
            Loading Boundary
          </Link>
          <Link /* @uxid examples/basic/src/app/page::HomePage-3.link-12 */ href="/boundaries/suspense" className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors">
            React Suspense
          </Link>
        </div>
      </div>
    </div>
  )
}

// @uxid examples/basic/src/app/page::FeatureCard
function FeatureCard({ icon, title, description, href }: {
  icon: string
  title: string
  description: string
  href?: ResolvedRouteHref
}) {
  const content = (
    <>
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </>
  );

  if (href) {
    return (
      <Link /* @uxid examples/basic/src/app/page::FeatureCard.link */ href={href} className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-400 transition-all block">
        {content}
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {content}
    </div>
  );
}
