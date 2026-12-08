import React from 'react'
import type { LayoutProps, Metadata } from '@farm.js/core'
import { Link } from '@farm.js/core/client'
import './globals.css'

export const metadata: Metadata = {
  title: 'Farm.js Basic Example',
  description: 'A basic example showcasing Farm.js features'
}

// @uxid examples/basic/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 h-16">
            <div className="text-xl font-bold text-gray-900">🚜 Farm.js</div>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link */ href="/" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Home
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-2 */ href="/about" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              About
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-3 */ href="/contact" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Contact
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-4 */ href="/users/123" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              User Demo
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-5 */ href="/query-demo" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Query Demo
            </Link>
            {/* Its middleware allows 10 requests a minute, so prefetch it on intent, not on every page view. */}
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-6 */ href="/farm-query-demo" prefetch="intent" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Farm Query
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-7 */ href="/api-demo" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              API Demo
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-8 */ href="/api-demo-client" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              API Client
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-9 */ href="/api-demo-client-advanced" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              API Client Advanced
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-10 */ href="/store-e2e" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Store Demo
            </Link>
            <Link /* @uxid examples/basic/src/app/layout::RootLayout-7.link-11 */ href="/storage-demo" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Storage Demo
            </Link>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}
