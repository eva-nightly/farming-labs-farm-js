# Unique selling propositions

_Each USP is sourced to a business document (verbatim) and mapped to the components that deliver it._

## Renderer-agnostic full-stack framework

Farm.js brings web apps and agent integrations into one framework, with a React default and adapters for other renderers.

- **Sources:**
  - `About_the_organisation.md`: "A full-stack, renderer-agnostic framework for building web apps and agent integrations, with an AOT React compiler."
  - `business.md`: "Farm.js, from Farming Labs, is a full-stack, renderer-agnostic framework for building web apps and agents."
  - `repository/docs/src/app/about/page.md`: "React is the default renderer, and Preact, Solid, Vue, and Svelte adapters use the same routing and server contracts."
- **Delivered by:** _no linked components_

## AOT React compiler for fast pages

The AOT React compiler is presented as making pages fast without hand-tuning.

- **Sources:**
  - `business.md`: "It ships an ahead-of-time (AOT) React compiler so pages are fast without hand-tuning."
- **Delivered by:** _no linked components_

## Web pages designed for people and agents

Farm.js apps serve server-rendered HTML, a Markdown copy of each page, and llms.txt by default; server functions can also become MCP tools for agents.

- **Sources:**
  - `repository/docs/src/app/about/page.md`: "Every Farm.js app serves its pages to people and to AI agents: server-rendered HTML, a Markdown copy of each page, and `llms.txt`, on by default."
  - `repository/docs/src/app/about/page.md`: "Apps can turn their server functions into MCP tools that agents call, and run agent runtimes such as Eve or Cloudflare Agents beside the app."
- **Delivered by:**
  - `packages/farm/src/llms-txt::createFarmDefaultLlmsTxt`, matched on name "txt" in createFarmDefaultLlmsTxt; name "llm" in createFarmDefaultLlmsTxt; name "default" in createFarmDefaultLlmsTxt
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Broad integrations and deployment options

Farm.js ships integrations for auth, billing, email, background jobs, storage, and agent runtimes, with deployment options including Vercel, Cloudflare, Netlify, Firebase, Docker, and Node servers.

- **Sources:**
  - `repository/docs/src/app/about/page.md`: "Around that core, Farm.js ships first-party integrations for auth, billing, email, background jobs, storage, and agent runtimes, a docs engine with search and an MCP server, and deployment to Vercel, Cloudflare, Netlify, Firebase, Docker, or any Node server."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Free and open source

Farm.js is free to use under the MIT license.

- **Sources:**
  - `repository/docs/src/app/about/page.md`: "Farm.js is free to use under the [MIT license](https://github.com/farming-labs/farm.js/blob/main/LICENSE)."
- **Delivered by:** _no linked components_

## Website agent-readiness check

Enter a website URL to get a score out of 100, evidence for each check, and a change to close each gap.

- **Sources:**
  - `repository/docs/src/app/agents/check/page.md`: "Is your site ready for agents? Enter a URL at [farmjs.dev/agents/check](/agents/check) and get a score out of 100, with the evidence for each check and the change that closes each gap."
- **Delivered by:**
  - `docs/src/components/agents/check-next-steps::describeGap`, matched on name "gap" in describeGap; module "score" in module docs/src; module "website" in module docs/src; +8 more
  - `docs/src/components/agents/check-next-steps::reportGaps`, matched on name "gap" in reportGaps; module "score" in module docs/src; module "website" in module docs/src; +8 more
  - `docs/src/components/agents/check-next-steps::AgentCheckNextSteps`, matched on named by the model while reading the business documents

## Agent-readable defaults for Farm.js apps

Farm.js apps serve Markdown pages and provide llms.txt, JSON-LD, and Open Graph from page metadata by default; a read-only MCP server is also available by default.

- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "Pages answer agents in Markdown by default, listed in `llms.txt`, readable through a read-only MCP server at `/mcp`, and described with JSON-LD and Open Graph from your metadata."
  - `repository/docs/src/app/agents/page.md`: "**Readable by default.** Pages answer agents with a Markdown mirror, by `.md` suffix or `Accept: text/markdown`."
  - `repository/docs/src/app/agents/page.md`: "`llms.txt`, `sitemap.xml`, and JSON-LD are on too (turn any of them off with `agent: { llmsTxt: false, sitemap: false, jsonLd: false }`); OpenAPI (`openapi`) stays off until you turn it on in config."
  - `repository/docs/src/app/agents/page.md`: "**A read-only MCP server by default.** `/mcp` lists, searches, and reads your public pages as Markdown for MCP clients, until you serve your own MCP server (`agent: { mcp: false }` turns it off)."
- **Delivered by:**
  - `packages/farm/src/llms-txt::createFarmDefaultLlmsTxt`, matched on name "txt" in createFarmDefaultLlmsTxt; name "llm" in createFarmDefaultLlmsTxt; name "default" in createFarmDefaultLlmsTxt
  - `packages/farm/src/markdown::createMarkdownMirrorResponse`, matched on name "mirror" in createMarkdownMirrorResponse; name "markdown" in createMarkdownMirrorResponse; name "response" in createMarkdownMirrorResponse
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Optional agent tools and integrations

Apps can expose selected tools through MCP and run an agent beside the app through an integration.

- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "Everything else is opt-in: an `mcp` block exposes the tools you choose, and an integration runs an agent beside your app."
  - `repository/docs/src/app/agents/page.md`: "**Agent runtimes.** Register Eve or Cloudflare Agents in `farm.config.ts` (`integrations: { agent: eve() }`)."
  - `repository/docs/src/app/agents/page.md`: "**API routes as MCP tools (experimental).** Expose selected endpoints and standalone tools through one Streamable HTTP server."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Planned agent infrastructure

Planned: manage agents alongside an app, deploy MCP servers and connect compatible clients, make websites agent-ready, and observe tool calls, logs, and failures.

- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "**Deploy agents.** Manage agents alongside your app and follow their lifecycle."
  - `repository/docs/src/app/agents/page.md`: "**Deploy MCP servers.** Connect compatible clients to them, and gather your servers behind a single tool that orchestrates them on each client's behalf, with access you explicitly allow."
  - `repository/docs/src/app/agents/page.md`: "**Make websites agent-ready.** Publish readable content and discoverable tool descriptions so compatible agents can understand your site, call approved actions, and receive results."
  - `repository/docs/src/app/agents/page.md`: "**Observe runs.** Follow tool calls, logs, and failures from request to response."
  - `repository/docs/src/app/agents/page.md`: "These are planned capabilities, not features available in Farm.js v0.1.0."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Coming next.** We're working on infrastructure to deploy agents and MCP servers, connect your tools, and observe runs from your Farm.js codebase."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "It is not part of v0.1.0."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Typed content publishing

The @farm.js/content plugin validates Markdown, MDX, JSON, and YAML content against schemas, generates types including computed fields, and supports remote sources without a separate content configuration file.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**`@farm.js/content`** gives blogs, changelogs, and documentation a typed publishing pipeline without a separate content configuration file."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Markdown and MDX frontmatter—or complete JSON and YAML documents—go through your schema before the app uses them."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Define collections in `farm.config.ts`, validate metadata with Zod or another Standard Schema validator, and read them from server code with `getCollection()`."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Farm.js generates the types, including computed fields such as reading time."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "A `remote()` source can feed the same pipeline from an API or database, including Sanity and Contentful."
- **Delivered by:** _no linked components_

## Local-first data sync

@farm.js/sync renders reads from a browser-local store, shows writes before the server responds, and queues offline edits until the connection returns.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**`@farm.js/sync`** keeps rows in the browser: reads render from a local store, writes show up before the server answers, and offline edits queue until the connection returns."
- **Delivered by:** _no linked components_

## CLI tools for diagnosis, preview, and migration

Farm.js provides commands to check app configuration and deployments, explain route handling, give a local app a public URL, and migrate Next.js or TanStack Start projects.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`farm doctor` checks your Node version, configuration, routes, deployment target, cron, and storage, and can probe a running deployment with `--url`."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`farm explain /some/path` tells you which route handles a URL and where it runs."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`farm preview` gives your local app a public URL for webhooks, OAuth callbacks, and testing on a phone."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`farm migrate next` and `farm migrate tanstack` move an existing Next.js App Router or TanStack Start project over."
- **Delivered by:**
  - `packages/farm-cli/src/migrate::planTanStackMigration`, matched on name "tan" in planTanStackMigration; name "migration" in planTanStackMigration; name "stack" in planTanStackMigration; +25 more
  - `packages/farm-cli/src/migrate::resolveMigrationCommand`, matched on name "migration" in resolveMigrationCommand; name "command" in resolveMigrationCommand; module "doctor" in module packages/farm-cli; +25 more

## Agent-friendly app discovery

Apps can provide Markdown page mirrors, OpenAPI references, and a docs engine with an index and agent discovery spec. Discovery describes the app but does not itself grant access to its data.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Pages have Markdown mirrors** by default."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "A `page.tsx` route is rendered and converted; a `page.md` route returns its source; a `page.md` next to a `page.tsx` overrides the generated version while browsers still get the React page."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Enable [OpenAPI](https://farmjs.dev/docs/openapi) to publish `/openapi.json` and a reference page from your typed routes."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The [docs engine](https://farmjs.dev/docs/docs-engine) adds Markdown, an `llms.txt`-style index, an agent discovery spec, and generated agent/skill instructions."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Discovery describes what an app offers."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "It does **not** create an MCP server or grant access to application data."
- **Delivered by:**
  - `packages/farm/src/markdown::createMarkdownMirrorResponse`, matched on name "mirror" in createMarkdownMirrorResponse; name "markdown" in createMarkdownMirrorResponse; name "create" in createMarkdownMirrorResponse; +1 more
  - `packages/farm/src/vite::farmLlmsTxtGeneratedPaths`, matched on name "txt" in farmLlmsTxtGeneratedPaths; name "llm" in farmLlmsTxtGeneratedPaths; name "generat" in farmLlmsTxtGeneratedPaths; +1 more

## Composable MCP tools

An MCP server can combine existing API routes and standalone tools, using shared authorization while reusing endpoint validation, middleware, and handlers where applicable.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Reuse an API route, define a tool without a route, or compose both.** Top-level `mcp` config brings them into one Streamable HTTP server with a shared authorization policy."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Endpoint-backed tools keep the validation, middleware, and handler your app already uses."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Standalone tools use `defineTool()` for operations that do not need their own HTTP endpoint."
- **Delivered by:** _no linked components_

## Browser-based WebMCP tools

@farm.js/webmcp can register named tools in a supporting browser while a page is open; tools can read page state or call a same-origin API using the user's browser session.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**WebMCP is a different surface.** `@farm.js/webmcp` registers named tools in a supporting browser while your page is open."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "A tool can read page state or call an existing same-origin API with the user's browser session."
- **Delivered by:** _no linked components_

## Use existing agent frameworks

Farm.js integrations connect Eve and Cloudflare Agents runtimes to an app without requiring a Farm.js-specific rewrite, while allowing teams to keep those runtimes' tools, state, and client SDKs.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Agents can live inside your app.** Start a chat endpoint with `farm add integration ai`; the [CLI guide](https://farmjs.dev/docs/cli#add-integrations) covers adding integrations to an existing app."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Bring the agent framework you already use.** You do not need to rewrite your agent around a Farm.js-specific API."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The Eve and Cloudflare Agents integrations connect their existing runtimes to your app, while you keep their tools, state, and client SDKs."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Typed full-stack app foundation

Farm.js provides app-directory routing with generated route types, typed APIs and data, validated server functions, and multiple rendering and caching options.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The parts every product needs, typed end to end:"
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**App-directory routing** with generated route types, layouts, route groups, and loading and error boundaries."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Typed APIs and data.** API routes produce a typed client (`apiClient.hello.get()`), and server queries give you deduplicated, prefetchable, invalidatable reads defined once on the server."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Server functions and mutations.** `createServerFn` gives shared server operations input and output validation."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Rendering control.** Streaming SSR, static generation, ISR-style revalidation, shared cache helpers with tag and path invalidation, and per-route runtime, region, and duration hints."
- **Delivered by:**
  - `packages/farm/src/server-fn::createServerFn`, matched on name "createServerFn" in packages/farm/src/server-fn.ts

## Broad integration ecosystem

Apps can connect provider services through integration scaffolds and packages, with routes, webhooks, typed callers, and lifecycle support; developers can also create app-local or community integrations.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Integrations connect a service to the app: its configuration, routes, webhooks, typed callers, and lifecycle."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The CLI has **15 provider scaffolds**."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The broader catalog covers **18 provider options across 17 dedicated packages**."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Use [`defineIntegration`](https://farmjs.dev/docs/integrations/custom) to build an app-local adapter or publish a community package with the same typed routes, configuration validation, and lifecycle hooks."
- **Delivered by:**
  - `packages/farm/src/integrations::defineIntegration`, matched on name "defineIntegration" in packages/farm/src/integrations.ts
  - `packages/farm/src/integrations::defineTypedIntegrationRoute`, matched on name "typed" in defineTypedIntegrationRoute; name "define" in defineTypedIntegrationRoute; name "integration" in defineTypedIntegrationRoute

## Development diagnostics included

DevTools ships in every new app and can inspect routes, integrations, runtime diagnostics, and the JavaScript served during development.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**DevTools** ships in every new app."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Open it from the button in the corner or with `Cmd + Shift + .` on macOS (`Ctrl + Shift + .` on Windows and Linux) to browse your routes and their runtime settings, inspect configured integrations, read runtime diagnostics, and compare your source with the JavaScript Vite actually served."
- **Delivered by:** _no linked components_

## Multiple renderer options

Preact, Solid, Vue, and Svelte share Farm.js routing, APIs, middleware, integrations, and deployment, alongside the default React renderer.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The default React renderer is built into core and is stable."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Preact, Solid, Vue, and Svelte use the same routing, APIs, middleware, integrations, and deployment."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Choose one when you create an app with the CLI's `--renderer` option."
  - `repository/README.md`: "React is the default renderer, and beta Preact, Solid, Vue, and Svelte adapters use the same routing and server contracts."
  - `repository/README.md`: "🎭 **Renderer choice**             | React by default, with Preact, Solid, Vue, and Svelte renderers selected by one line of config — same routes, server functions, and integrations everywhere."
- **Delivered by:** _no linked components_

## AI and agent capabilities

Farm.js lists AI SDK chat routes, Cloudflare Agents, and Eve among its provider options, and supports composable MCP tools for applications.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The release snapshot: **18 provider integration options, 15 official plugins, composable MCP tools, and five renderers.** Those are separate capabilities, not a count inflated by compatibility exports or helper packages."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**AI and agents · 3:** AI SDK chat routes, Cloudflare Agents, and Eve."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "We count MCP separately: applications compose API endpoints and standalone tools through `mcp` in Farm.js config, or opt endpoints in with route-owned metadata."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Integrate with separately hosted agents

Farm.js can connect to an existing agent service over HTTP or through a server-only API route, without requiring Farm.js to start or compose it. Streaming responses are supported when the SDK and deployment allow it.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Set the adapter's `origin`, or use `EVE_BASE_URL` / `CF_AGENT_ORIGIN`, to connect an existing service instead of having Farm.js start and compose it."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Other agent frameworks fit through ordinary APIs.** Call a runtime-compatible SDK from a server-only [API route](https://farmjs.dev/docs/api-routes), or connect to a separately hosted agent over HTTP."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Return a standard `Response`, including a stream when the SDK and deployment support it."
- **Delivered by:**
  - `packages/farm-eve/src/index::eve`, matched on name "EVE_BASE_URL" in the code of packages/farm-eve/src/index.ts
  - `packages/farm-cf-agent/src/index::cfAgent`, matched on name "CF_AGENT_ORIGIN" in the code of packages/farm-cf-agent/src/index.ts
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Typed, generated app interfaces

Routes, params, API calls, and configuration are typed and generated, helping catch incorrect assumptions at type-check time.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**And for the agents writing your code,** routes, params, API calls, and configuration are typed and generated, so a wrong guess fails at type-check instead of in production."
- **Delivered by:** _no linked components_

## Stable first-class deployment targets

`deploy.target` supports tested Nitro outputs for Node, Vercel, Cloudflare Pages, and Netlify; `farm deploy` wraps the Vercel, Cloudflare, and Netlify CLIs.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`deploy.target` maps to a tested Nitro output: `node`, `vercel`, `cloudflare` (Cloudflare Pages), and `netlify` are stable first-class targets."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "`farm deploy` wraps the platform CLIs for Vercel, Cloudflare, and Netlify."
- **Delivered by:**
  - `packages/farm-cli/src/deploy::deployNetlify`, matched on name "netlify" in deployNetlify; name "deploy" in deployNetlify; module "cloudflare" in module packages/farm-cli; +8 more
  - `packages/farm/src/config::assertFarmDeployTargetSupported`, matched on name "support" in assertFarmDeployTargetSupported; name "deploy" in assertFarmDeployTargetSupported; name "target" in assertFarmDeployTargetSupported

## Viby SDK for vibe-coding products

The open-source, framework-agnostic TypeScript SDK provides durable chats, generation attempts and events, immutable source versions, workspace tools, and optional sandbox previews for building persistent, skill-guided vibe-coding products.

- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "**Viby SDK is the infrastructure behind the experience.** `@viby/sdk` is an open-source, framework-agnostic TypeScript SDK for building persistent, skill-guided vibe coding products."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "It handles durable chats, generation attempts and events, immutable source versions, workspace tools, and optional sandbox previews."
- **Delivered by:** _no linked components_

## Start with an API, add screens when needed

Farm.js apps can begin as API-only services and later add web pages or mobile screens that use the same API.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "You can build a Farm.js app with just an API."
  - `repository/docs/src/app/blog/0.2/page.md`: "When you need a screen, you can add a web page or a mobile screen that uses the same API."
  - `repository/docs/src/app/blog/0.2/page.md`: "Set it to `false` and Farm.js builds an API server: no React install, page renderer, or browser bundle."
- **Delivered by:** _no linked components_

## Migrate existing backends incrementally

Existing Hono, Elysia, Express, Koa, Fastify, or Nest handlers can be mounted in Farm.js, allowing a service to move one route at a time.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "**Bring an existing backend.** Mount Hono or Elysia with `mountFetchHandler`, or Express, Koa, Fastify, and Nest with `mountNodeHandler` on Node."
  - `repository/docs/src/app/blog/0.2/page.md`: "Move a service into Farm.js one route at a time."
- **Delivered by:**
  - `packages/farm/src/api/mount::mountFetchHandler`, matched on name "mountFetchHandler" in packages/farm/src/api/mount.ts
  - `packages/farm/src/api/node::mountNodeHandler`, matched on name "mountNodeHandler" in packages/farm/src/api/node.ts

## Measured React rendering performance

In the reported keyed-table test, swapping two of 1,000 rows took 0.2 ms with the compiler versus 3.8 ms without it, a reported 19× speedup.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "**Row swaps 19× faster than plain React.** We built the same keyed table with the compiler off and on."
  - `repository/docs/src/app/blog/0.2/page.md`: "Swapping two of its 1,000 rows takes 0.2 ms from click to DOM write instead of 3.8 ms, the median of 25 runs."
- **Delivered by:**
  - `examples/react-compiler-js-framework-benchmark/scripts/summarize-official::cpuSpeedups`, matched on name "speedup" in cpuSpeedups; module "swapp" in module examples/react-compiler-js-framework-benchmark; path "compil" in examples/react-compiler-js-framework-benchmark/scripts/summarize-official; +7 more

## Lower JavaScript and improved throughput with server components

In the reported comparison, the islands version loaded 27.6 KB of JavaScript versus 71.0 KB with React Flight; the article also reports 224 requests per second for a long blog post versus 31.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "With islands, a page loads 27.6 KB of JavaScript instead of 71.0 KB with React Flight and does about half the main-thread work, because its client components wait for a click."
  - `repository/docs/src/app/blog/0.2/page.md`: "A long blog post serves 224 requests per second instead of 31."
- **Not in the sources:** The quotes do not identify this comparison as being with server components.
- **Delivered by:**
  - `benchmarks/server-components-payload/throughput::requestsPerSecond`, matched on name "second" in requestsPerSecond; path "throughput" in benchmarks/server-components-payload/throughput; name "request" in requestsPerSecond; +7 more

## Farm.js Infra for teams working with agents

Farm.js Infra gives a team one place to share a running app, see which tools are called, and respond to an agent waiting for a person.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Farm.js Infra gives a team one place to share a running app, see which tools get called, and answer an agent that is waiting for a person."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Rust routes through the experimental Polyroute integration

The experimental integration can compile a Rust route to WebAssembly and expose it as a Farm.js Fetch handler.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Polyroute compiles this file to WebAssembly and gives Farm.js a Fetch handler."
  - `repository/docs/src/app/blog/0.2/page.md`: "In the experimental Polyroute integration, the unit you move to Rust is a route."
  - `repository/docs/src/app/blog/0.2/page.md`: "Its Farm.js config loads the Polyroute Vite plugin when you enable it for development or a build."
- **Delivered by:** _no linked components_

## Existing capabilities in Farm.js 0.1.0

The article says Farm.js 0.1.0 already had typed routes, five renderers, server functions, MCP tools, and production deployments.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Farm.js 0.1.0 already had typed routes, five renderers, server functions, MCP tools, and production deployments."
- **Delivered by:** _no linked components_

## Rust routes in Farm.js

Polyroute compiles Rust route handlers to WebAssembly and supplies a Fetch adapter, while Farm.js handles URL discovery and middleware.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "<BlogFigure kind="polyroute" caption="At build time Polyroute compiles the Rust route to WebAssembly and gives Farm.js a Fetch handler."
  - `repository/docs/src/app/blog/0.2/page.md`: "A request runs Farm.js's middleware first, then the Rust handler." />"
  - `repository/docs/src/app/blog/0.2/page.md`: "Farm.js discovers the URL and runs its usual middleware."
  - `repository/docs/src/app/blog/0.2/page.md`: "Polyroute compiles the handler to WebAssembly and supplies the Fetch adapter."
- **Delivered by:** _no linked components_

## Native and web screens in one mobile app

Farm.js supports native screens alongside web pages in native tabs, including a native screen at the same URL as a web page; both can call the same API.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Farm.js can also show web pages inside native tabs and keep your place when you switch tabs."
  - `repository/docs/src/app/blog/0.2/page.md`: "For a screen that uses the camera, put a `page.native.tsx` beside its web page."
  - `repository/docs/src/app/blog/0.2/page.md`: "The phone opens the native screen at the same URL."
  - `repository/docs/src/app/blog/0.2/page.md`: "Both screens can call the same API."
- **Delivered by:**
  - `examples/mobile/src/app/(styled)/camera/page.native::CameraScreen`, matched on name "camera" in CameraScreen; name "scre" in CameraScreen; path "native" in examples/mobile/src/app/(styled)/camera/page.native; +6 more
  - `packages/farm-cli/src/mobile::listFarmMobileNativeScreens`, matched on name "screen" in listFarmMobileNativeScreens; name "native" in listFarmMobileNativeScreens; name "mobile" in listFarmMobileNativeScreens; +8 more

## Automatic native views for recognized pages

With `mobile.native.auto` enabled, Farm.js can analyze pages and render recognized ones with native views from the server’s output.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "With `mobile.native.auto` enabled, Farm.js analyzes pages and can draw the ones it recognizes with native views from the server’s output."
- **Delivered by:** _no linked components_

## Server-rendered pages with selective hydration

Islands keeps the page on the server and hydrates independent client components in place; a component can wait until it enters the viewport before hydrating.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "With islands, the page stays on the server and each independent client component hydrates in place."
  - `repository/docs/src/app/blog/0.2/page.md`: "A control marked `client:visible` can wait until it enters the viewport."
- **Delivered by:** _no linked components_

## Compiler-assisted local React updates

When the compiler can prove the state-to-DOM binding is safe, local updates patch that binding; otherwise, ordinary React reconciliation handles the update.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "If Farm.js's ahead-of-time compiler can prove which state cell supplies that text and which DOM node receives it, it can prepare that binding at build time."
  - `repository/docs/src/app/blog/0.2/page.md`: "A local update then patches the binding."
  - `repository/docs/src/app/blog/0.2/page.md`: "When the component depends on behavior the compiler cannot prove safe, ordinary React reconciliation handles the update."
- **Delivered by:**
  - `packages/farm-react/src/compiler-runtime::prepareKeyedRowBindingUpdate`, matched on name "prepare" in prepareKeyedRowBindingUpdate; name "bind" in prepareKeyedRowBindingUpdate; name "update" in prepareKeyedRowBindingUpdate; +14 more

## Safer schema changes

Preview changes before applying them and check live schemas.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Preview changes before applying them, check live schemas, and require explicit approval for destructive work."
- **Delivered by:**
  - `packages/farm/src/schema-extend::describeSchemaExtensionApproval`, matched on name "approval" in describeSchemaExtensionApproval; name "schema" in describeSchemaExtensionApproval
  - `packages/farm/src/schema-foreign-keys::describeForeignKeyApproval`, matched on name "approval" in describeForeignKeyApproval; path "schema" in packages/farm/src/schema-foreign-keys

## Vite-powered development and production

Uses Vite 8 for development and production, with renderer-island updates during hot reload.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Vite 8 powers development and production, with renderer-island updates during hot reload."
- **Delivered by:** _no linked components_

## React compiler report

Can report which client updates Farm.js can compile.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Move `experimental.serverComponents` to the top-level `serverComponents` and keep the current rendering mode explicit, then enable the React compiler report if you want to see which client updates Farm.js can compile."
  - `repository/docs/src/app/blog/react-compilers-compared/page.md`: "Turn the compiler on with a report:"
  - `repository/docs/src/app/blog/react-compilers-compared/page.md`: "Run `farm build` and open `.farm/react-compiler.json`."
  - `repository/docs/src/app/blog/react-compilers-compared/page.md`: "It lists every component the compiler took and the reason for every one it left to React."
- **Delivered by:** _no linked components_

## Shareable previews on your existing host

Open a public URL for a local app, let teammates try it, and inspect request paths, HTTP status, and response time in Previews. The app’s deployment stays on its current host.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The CLI prints a public URL and a dashboard link for that session."
  - `repository/docs/src/app/blog/0.2/page.md`: "A teammate can try the checkout while you watch the request path, HTTP status, and response time in **Previews**."
  - `repository/docs/src/app/blog/0.2/page.md`: "Your deployment stays on its current host."
- **Delivered by:**
  - `packages/farm-cli/src/local-url::createHttpLocalUrl`, matched on name "http" in createHttpLocalUrl; name "local" in createHttpLocalUrl; name "url" in createHttpLocalUrl; +11 more
  - `packages/farm-cli/src/preview-gateway::watchLocalPreviewTarget`, matched on name "watch" in watchLocalPreviewTarget; name "local" in watchLocalPreviewTarget; name "preview" in watchLocalPreviewTarget; +11 more

## Agent and tool-call analytics

Explore requests, tool calls, and changes across development, staging, and production; inspect tool schemas, calls, failures, and—where enabled—payloads with recognized secret fields redacted.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Overview then shows requests, tool calls, and changes from the preceding period."
  - `repository/docs/src/app/blog/0.2/page.md`: "Switch between development, staging, and production to investigate the right traffic."
  - `repository/docs/src/app/blog/0.2/page.md`: "The activity explorer lets you filter by route, client, status, and duration."
  - `repository/docs/src/app/blog/0.2/page.md`: "Open a tool to see its schema, calls, and failures."
  - `repository/docs/src/app/blog/0.2/page.md`: "Tool details can include arguments and results with recognized secret fields redacted."
- **Delivered by:** _no linked components_

## Audit and monitor agent discoverability

Audit a public URL for what an agent can discover and read, get suggested changes, and monitor later scans to compare scores and changed checks.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "**Site audit.** You can enter a public URL before you instrument the app."
  - `repository/docs/src/app/blog/0.2/page.md`: "The audit checks what an agent can discover and read, including Markdown, robots rules, sitemaps, OpenAPI, and MCP discovery."
  - `repository/docs/src/app/blog/0.2/page.md`: "Each report points to changes you can make."
  - `repository/docs/src/app/blog/0.2/page.md`: "Monitor a site to compare scores and see which checks changed on later scans."
- **Delivered by:** _no linked components_

## Durable agent runs

Agent runs can wait for events or approval across deployments, resume when a verified payment event arrives, and let disconnected clients reconnect from their last event.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "With `@farm.js/agent`, the run records what it is waiting for:"
  - `repository/docs/src/app/blog/0.2/page.md`: "A verified payment event can resume the matching order."
  - `repository/docs/src/app/blog/0.2/page.md`: "An approval can pause a run across a deployment, and a disconnected client can reconnect from its last event."
  - `repository/docs/src/app/blog/agent-native/page.md`: "`run.step` runs once and is replayed from the run's journal afterwards, so a restart does not charge the card twice."
  - `repository/docs/src/app/blog/agent-native/page.md`: "`run.interrupt` pauses the run until an answer arrives, across restarts and deploys — the human approval is part of the program, not a callback you wire around it."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Runs can sleep for days."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "**A durable agent saves its progress outside the process, so a run can continue after the request, the process, or the deployment that started it is gone.**"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "The fix is to write down each finished step and each open question, then continue from that record on whichever server receives the answer."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "The second can run on a different server, a day later, after a deploy."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Bring-your-own-renderer support

Renderer adapters can compile components, render them to HTML, and hydrate them in a browser. Third-party authors can run the renderer conformance suite against their adapters.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Its adapter tells Farm.js how to compile a `.leaf` file, render the component as HTML, and hydrate it in a browser."
  - `repository/docs/src/app/blog/0.2/page.md`: "Third-party authors can install the renderer conformance suite from npm and run it against their own adapters."
- **Delivered by:** _no linked components_

## Multiple renderer and API options

Shared renderer APIs extend typed links, action forms, and browser imports of server functions to Solid, Vue, and Svelte. Server functions and queries can also be exposed as MCP tools, with OpenAPI and public catalogs describing API surfaces.

- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Solid, Vue, and Svelte also gain typed links, action forms, and browser imports of server functions."
  - `repository/docs/src/app/blog/0.2/page.md`: "**More ways to expose an API.** Register server functions and queries as MCP tools with their validation, middleware, and handler."
  - `repository/docs/src/app/blog/0.2/page.md`: "OpenAPI includes plugin routes and lets you hide selected routes, while the public manifest and API catalog describe available surfaces."
- **Not in the sources:** The quotes do not say that the renderer APIs are shared.
- **Delivered by:**
  - `packages/farm/src/app-manifest-config::readHide`, matched on name "hide" in readHide; path "manifest" in packages/farm/src/app-manifest-config
  - `packages/farm/src/__tests__/openapi-route-visibility.test::expectDescribedRoutes`, matched on name "describ" in expectDescribedRoutes

## Agent-readable outputs by default

A newly generated Farm.js app serves Markdown for the homepage and docs via content negotiation and `.md` URLs, plus `llms.txt`, an MCP endpoint, an API catalog, and an agent skills index—all demonstrated without configuration changes.

- **Sources:**
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "I generated a new app with `pnpm create @farm.js/app` (version 0.1.74), ran `farm build`, started it, and ran the same checks without changing any config:"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "Homepage, `Accept: text/markdown`              | 626 bytes of Markdown (the HTML is 6.8 KB)"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "Docs page, `Accept: text/markdown`             | 1.5 KB of Markdown (the HTML is 22 KB)"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "`/index.md`, `/docs.md`                        | Markdown"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "`/llms.txt`, `/llms-full.txt`                  | Yes"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "`/mcp`                                         | Answers `initialize`"
  - `repository/docs/src/app/blog/agent-markdown-scan/page.md`: "`/.well-known/api-catalog`, agent skills index | Yes"
- **Delivered by:**
  - `packages/farm-mcp/src/index::answerUnhandledSkillsRequest`, matched on name "answ" in answerUnhandledSkillsRequest; name "skill" in answerUnhandledSkillsRequest; module "known" in module packages/farm-mcp; +11 more
  - `packages/farm/src/markdown::applyMarkdownNegotiationHeaders`, matched on name "negotiation" in applyMarkdownNegotiationHeaders; name "markdown" in applyMarkdownNegotiationHeaders; description "response" in its description
  - `packages/farm/src/llms-txt::createFarmDefaultLlmsTxt`, matched on name "txt" in createFarmDefaultLlmsTxt; name "llm" in createFarmDefaultLlmsTxt; name "default" in createFarmDefaultLlmsTxt; +1 more

## Markdown responses with token-aware reading

Farm.js can return rendered pages as Markdown on the page’s own URL, supports page-specific Markdown overrides, and provides section links, token-limited pagination, and ETags.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "In Farm.js, every page already has a Markdown representation."
  - `repository/docs/src/app/blog/agent-native/page.md`: "The same content answers `Accept: text/markdown` on the page's own URL, so an agent does not have to know about the `.md` convention to get text back."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Add a `page.md` next to `page.tsx` and it replaces the generated version without touching the React page — useful when the generated text is accurate but you want it phrased for a reader who cannot see the layout."
  - `repository/docs/src/app/blog/agent-native/page.md`: "A heading tree, with each section's cost and a link that returns exactly that section."
  - `repository/docs/src/app/blog/agent-native/page.md`: "`?max_tokens=2000` pages a long document into parts that break where a reader would pause, each ending with a cursor link to the next, also sent as a `Link: …; rel="next"` header."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Every Markdown response carries an `ETag`, so an agent re-reading your docs weekly transfers nothing when nothing changed."
- **Delivered by:**
  - `packages/farm/src/markdown-view::packages/farm/src/markdown-view.ts`, matched on name "max_tokens" in the code of packages/farm/src/markdown-view.ts
  - `packages/farm/src/markdown-view::estimateFarmMarkdownTokens`, matched on name "max_tokens" in the code of packages/farm/src/markdown-view.ts

## Machine-readable site discovery

Farm.js provides `/llms.txt` and `/llms-full.txt`, and generates sitemap, schema.org JSON-LD, and app metadata including tool schemas.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "`/llms.txt` is on by default and lists your static pages with their own metadata:"
  - `repository/docs/src/app/blog/agent-native/page.md`: "The index does not only say what there is to read — it says what there is to _call_, and where the machine-readable description of those tools lives."
  - `repository/docs/src/app/blog/agent-native/page.md`: "`/llms-full.txt` inlines every listed page into one document, `sitemap.xml` and schema.org JSON-LD are generated from the metadata you already wrote, and `/.well-known/farmjs.json` describes the app itself: its version, renderer, integrations by category, and the JSON Schema of every tool it serves."
- **Delivered by:** _no linked components_

## Content access preserves route authorization

Markdown responses preserve the access behavior of the HTML route, while generated indexes fetch without credentials so guarded pages are not exposed with a body.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "**A page's Markdown is the same response that caller would have gotten for the HTML.** Not a copy that forgot about your guard."
  - `repository/docs/src/app/blog/agent-native/page.md`: "The mirror redirects, because the page redirects."
  - `repository/docs/src/app/blog/agent-native/page.md`: "A signed-in caller gets their own account as Markdown; an anonymous one gets the sign-in redirect, in both representations."
  - `repository/docs/src/app/blog/agent-native/page.md`: "The generated indexes go further: they fetch each page with a fresh request carrying no cookies, no `Authorization`, no custom headers, and no client IP — so a guarded page keeps its title and URL in `llms-full.txt` but arrives with no body."
- **Delivered by:**
  - `packages/farm/src/markdown::preserveMarkdownResponseCookies`, matched on name "preserve" in preserveMarkdownResponseCookies; name "cooki" in preserveMarkdownResponseCookies; name "markdown" in preserveMarkdownResponseCookies; +1 more
  - `packages/farm/src/markdown::preserveMarkdownResponseControlHeaders`, matched on name "preserve" in preserveMarkdownResponseControlHeaders; name "markdown" in preserveMarkdownResponseControlHeaders; name "response" in preserveMarkdownResponseControlHeaders; +1 more
  - `packages/farm/src/markdown::createMarkdownAccessResponse`, matched on name "acces" in createMarkdownAccessResponse; name "markdown" in createMarkdownAccessResponse; name "response" in createMarkdownAccessResponse; +2 more

## Experimental MCP tools reuse API routes

The experimental API MCP integration exposes existing API routes as tools, scopes tool discovery to the caller, and reuses route schemas, middleware, and validation. Apps also serve a read-only MCP server over public pages.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "Farm.js's `@farm.js/mcp` takes the other route: a tool _is_ an API route you already have."
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The tool catalog is per caller.** `authorize` returns which tools this caller has, so discovery itself is scoped."
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The schema came from the route.** That `enum` is the `z.enum(["active", "planned"])` on the endpoint's query, converted to JSON Schema."
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The route's own pipeline runs.** A tool call is a request for the endpoint's path, carrying the agent's headers, so the middleware and integration guards protecting that path run first — exactly as they do for a direct `POST`."
  - `repository/docs/src/app/blog/agent-native/page.md`: "And when the model invents a bad argument, your validator catches it, with your message:"
  - `repository/docs/src/app/blog/agent-native/page.md`: "API MCP is experimental, and so is [WebMCP](/docs/plugins/webmcp), its browser-side counterpart, where a component registers tools that live only while the page is open and call your APIs with the user's own session."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Without either, every app still serves a read-only MCP server at `/mcp` over its public pages — the floor is "agents can read you", not "agents can act"."
- **Delivered by:**
  - `packages/farm/src/__tests__/mcp-endpoint-middleware.test::expectToolsMatchDirectRequests`, matched on name "direct" in expectToolsMatchDirectRequests; name "request" in expectToolsMatchDirectRequests; path "endpoint" in packages/farm/src/__tests__/mcp-endpoint-middleware.test; +1 more

## Works with agent frameworks and protocols

Agents built with the named SDKs and frameworks work unchanged. They can be exposed through HTTP endpoints and MCP, with A2A agent cards and reconnectable AG-UI event streams.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "Agents written with the AI SDK, Mastra, LangGraph or the OpenAI Agents SDK work unchanged, and their own pauses become interrupts: tool approvals, Mastra's `suspend()`, LangGraph's `interrupt()`."
  - `repository/docs/src/app/blog/agent-native/page.md`: "`POST /api/agent/agents/:name/runs`      | Starts a run. `Accept: text/event-stream` streams it"
  - `repository/docs/src/app/blog/agent-native/page.md`: "`POST /api/agent/mcp`                    | The same agents, as MCP tools"
  - `repository/docs/src/app/blog/agent-native/page.md`: "A caller that speaks MCP gets the durable agents in the same vocabulary as the endpoint-backed tools from the previous section, and the same app authorizes both."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Every agent also gets an A2A agent card, and the event stream follows [AG-UI](https://docs.ag-ui.com), so a client reconnecting after a dropped connection picks up from the last event it saw instead of starting over."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Agent surfaces derived from the app

Farm.js generates agent-facing surfaces from app routes and configuration, including Markdown, MCP schemas, authorization, and form actions—reducing the risk that separate descriptions drift out of sync.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "Markdown for a React page             | Render it yourself, or author pages twice | Generated from the page"
  - `repository/docs/src/app/blog/agent-native/page.md`: "Partial reads, token estimates, ETags | Yours to build                            | `?outline`, `?section`, `?max_tokens`"
  - `repository/docs/src/app/blog/agent-native/page.md`: "MCP tool schemas                      | Write them beside your route schemas      | Derived from the route"
  - `repository/docs/src/app/blog/agent-native/page.md`: "MCP authorization                     | A second auth path                        | The route's middleware, plus a per-caller catalog"
  - `repository/docs/src/app/blog/agent-native/page.md`: "Form descriptions for agents          | —                                         | `?actions`"
  - `repository/docs/src/app/blog/agent-native/page.md`: "Every row in the first column is a place where two descriptions of one operation can disagree."
  - `repository/docs/src/app/blog/agent-native/page.md`: "The failure mode is not an error page; it is an agent confidently calling a tool whose schema is a release behind, or a Markdown mirror still serving a page you put behind a paywall last month."
- **Not in the sources:** The quotes do not say that these surfaces are generated from configuration.
- **Delivered by:**
  - `packages/farm/src/markdown-view::packages/farm/src/markdown-view.ts`, matched on name "max_tokens" in the code of packages/farm/src/markdown-view.ts
  - `packages/farm/src/markdown-view::estimateFarmMarkdownTokens`, matched on name "max_tokens" in the code of packages/farm/src/markdown-view.ts
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Check any public site for agent-readiness gaps

The online checker reads public responses and scores sites on any framework without requiring an installation, then identifies changes that would close gaps.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "**Check what you already answer.** Paste your URL into [farmjs.dev/agents/check](https://farmjs.dev/agents/check)."
  - `repository/docs/src/app/blog/agent-native/page.md`: "It reads only public responses, so it scores any site on any framework with nothing installed, and names the change that closes each gap."
- **Delivered by:**
  - `docs/src/components/agents/check-next-steps::describeGap`, matched on name "gap" in describeGap; path "check" in docs/src/components/agents/check-next-steps; module "farmj" in module docs/src; +10 more
  - `docs/src/components/agents/check-next-steps::reportGaps`, matched on name "gap" in reportGaps; path "check" in docs/src/components/agents/check-next-steps; module "farmj" in module docs/src; +10 more
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## One app supports both tools and durable actions

The post distinguishes read-oriented tool calls from consequential actions such as refunds, and argues that agent-native sites need both.

- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "The honest framing: a tool call is the right shape for "what are my active projects", and a durable run is the right shape for "refund this order"."
  - `repository/docs/src/app/blog/agent-native/page.md`: "A site that is agent-native for real needs both, because the second category is where the money and the mistakes are."
- **Delivered by:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "agent" in module examples/agent; module "where" in module examples/agent; +2 more
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Use different UI libraries with Farm.js

Farm.js supports integrating a UI library through an adapter, while Farm.js provides routing, layouts, data loading, server functions, caching, navigation, and deployment.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "title: "Build your own renderer, build your own full-stack framework" description: "How to plug any UI library into Farm.js, one piece at a time: a descriptor, three small modules, a few hooks, islands, and two ways to use a component library."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js owns routing, layouts, data loading, server functions, caching, navigation, and deployment."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**The Farm.js adapter** describes the library to Farm.js and exports the server, client, and Vite modules."
- **Delivered by:** _no linked components_

## Bring custom renderers to Farm.js

Farm.js supports custom renderers and file formats, including routes written in formats other than `.tsx`.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Svelte and Vue routes aren't `.tsx` files, and yours don't have to be either."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js asks two things of it:"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "`.leaf` files then work as pages, layouts, dynamic segments, and error and not-found pages, next to `.tsx` routes in the same app."
- **Delivered by:** _no linked components_

## Server functions callable from browser code

Server functions run on the server and can be called from browser code like ordinary functions; Farm.js validates inputs and returns results.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "A server function runs on the server, and browser code calls it like a function."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The browser gets references, not handlers."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Each call posts its input to the current page, and the server validates it, runs the handler, and sends back the result."
- **Delivered by:** _no linked components_

## Streaming server rendering

Custom renderers can stream HTML, allowing earlier page content to remain visible while slower content loads.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "To stream, export one of these from the server module, and turn on its flag in the descriptor's `capabilities.streaming` (and in the server module's `capabilities`, if it exports one):"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**`renderToReadableStream(element, options)`** returns a Web `ReadableStream` of HTML."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**`renderToPipeableStream(element, callbacks)`** returns an object with `pipe(destination)`, for Node streams."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The first paragraph stays visible while the list loads."
- **Delivered by:**
  - `packages/farm-vue/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +13 more
  - `packages/farm-solid/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +11 more
  - `packages/farm-vue/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +13 more
  - `packages/farm-solid/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +11 more
  - `packages/farm-preact/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +8 more
  - `packages/farm/src/server/renderer::pipeFarmRendererWebStream`, matched on name "pipe" in pipeFarmRendererWebStream; name "stream" in pipeFarmRendererWebStream
  - `packages/farm-preact/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +8 more
  - `examples/custom-renderer/leaf/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +7 more

## Selective hydration with islands

With islands enabled, a server-rendered page can remain HTML while individual client components hydrate independently when needed.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "With islands, a server page stays HTML, and only its client components hydrate, each on its own and when it's needed."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Since 0.1.84, that works with any renderer that opts in."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js's island runtime hydrates each island with the client module's `createElement()` and `hydrateRoot()` from step 3, and unmounts it when a navigation removes it."
- **Delivered by:** _no linked components_

## Use custom elements with any HTML-capable renderer

A renderer that can write HTML can use the custom element, without writing an adapter.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Or write no adapter at all."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**A custom element is just a tag, so any renderer that can write HTML can use it.**"
- **Delivered by:** _no linked components_

## Hydrate individual components with islands

A custom renderer can opt into islands to hydrate individual components on a server-rendered page.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "A custom renderer can opt into [islands](#step-9-optional-islands) to hydrate individual components on a server-rendered page."
- **Delivered by:** _no linked components_

## Renderer-independent routing helpers

`notFound()` and `redirect()` work with any renderer.

- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "`notFound()` and `redirect()` pulled in React, and browser code couldn't import server functions outside React."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Both work with any renderer since 0.1.81."
- **Delivered by:** _no linked components_

## Choose hosted agent services independently

Run history, wake-ups, and approval handling are separate services, so an app can choose which ones it needs—for example, keep run storage in Redis while using Infra for approvals.

- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Storing a run, waking it, and answering it are separate jobs."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Pick the ones your app needs."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Hosted run history          | `storage: "farmjs"`              | Farm.js Infra stores run state"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Hosted wake-ups             | Runtime key and a deployment URL | Infra calls the app when work is due"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Approval inbox              | The same key and URL             | An owner or admin answers in Infra"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Your Redis, Infra approvals | `AGENT_UNIT_CLOCK=local`         | Your timers wake runs"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "An app that already stores runs in Redis can keep them there and still use the approval inbox."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Infra then handles approvals only, and your own timers or a scheduled sweep recover runs and wake sleeping work."
- **Delivered by:** _no linked components_

## Resume the exact paused run

Infra’s approval callback resumes the same pause with the answer, rather than applying a late answer to a later pause with the same name.

- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Infra sends a signed callback to your deployment, and the engine resumes that exact pause with this answer."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "A late answer cannot resume a later pause that has the same name."
- **Delivered by:** _no linked components_

## Continue saved runs after an engine replacement

A saved run can be answered from a new engine after the engine is replaced, allowing the run to continue from its saved state.

- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "This test parks a run, replaces the engine while the approval is pending, and answers the saved run from the new one."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Park a run on the deployed app, redeploy, and answer the saved run ID."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Whichever server is running when the answer arrives picks up from there."
- **Delivered by:** _no linked components_

## Keep your existing stack

Use the agent framework and web app you already have; Farm.js Infra is optional, and can provide run storage, scheduled wake-ups, and a place for reviewers to respond.

- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "You keep the agent framework you already use and the web app you already have."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Farm.js Infra is optional."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "It can store runs, wake them on time, and give reviewers a place to answer."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "An AI SDK agent asks for the same approval inside a tool."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "The adapters keep model and tool results, or the framework's own checkpoints, so the engine can resume the run."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Progressive MCP discovery

Farm.js sites and MCP plugin apps support searching and inspecting tools on demand, avoiding the need to load every tool schema before a task begins.

- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "title: "Mount any Farm.js app as a filesystem." description: "Every Farm.js site and @farm.js/mcp app now supports mcpfs-style progressive discovery: 0-RTT search and --help, SHA-256 verified skill:// resources, TTL caching, and cross-platform mounts from the Farm.js CLI.""
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "**Every Farm.js site and `@farm.js/mcp` plugin app now speaks that model end to end — both over standard Streamable HTTP for `mcpfs-fusefs` / `mcpfs-virtiofs` on Linux, and through Farm.js's built-in `farm mcp` CLI and cross-platform filesystem projection on macOS, Windows, and Linux.**"
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "After that, `search`, `help`, `call <tool> --help`, and `status` make **zero HTTP requests**."
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "When the agent is ready to act, `farm mcp call` turns the tool's JSON Schema into typed CLI flags — including nested dot-path flags, boolean `--no-*` negation, `--input '<json>'`, and piped stdin:"
- **Delivered by:**
  - `packages/farm-cli/src/mcp/schema-cli::extractToolFlagSpecs`, matched on name "flag" in extractToolFlagSpecs; module "mcpf" in module packages/farm-cli; module "projection" in module packages/farm-cli; +37 more
  - `packages/farm-cli/src/mcp/client::partitionResourcesAndSkills`, matched on name "resourc" in partitionResourcesAndSkills; name "skill" in partitionResourcesAndSkills; module "mcpf" in module packages/farm-cli; +37 more

## Cross-platform filesystem access

Farm.js provides a filesystem projection for macOS, Windows, and Linux, with Linux FUSE and virtiofs options.

- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "**Every Farm.js site and `@farm.js/mcp` plugin app now speaks that model end to end — both over standard Streamable HTTP for `mcpfs-fusefs` / `mcpfs-virtiofs` on Linux, and through Farm.js's built-in `farm mcp` CLI and cross-platform filesystem projection on macOS, Windows, and Linux.**"
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "And if your agent prefers walking a directory directly, `farm mcp mount` projects the entire server into a portable folder on macOS, Windows, and Linux:"
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "On Linux, pass `--fuse` or `--virtiofs` (with optional `--dry-run`) to hand the exact endpoint and token env mapping straight to `mcpfs-fusefs` or `mcpfs-virtiofs`."
- **Delivered by:**
  - `packages/farm-cli/src/mcp/mount::runNativeMcpfsMount`, matched on name "mcpf" in runNativeMcpfsMount; name "mount" in runNativeMcpfsMount; module "dry" in module packages/farm-cli; +21 more
  - `packages/farm-cli/src/mcp/mount::buildNativeMcpfsCommand`, matched on name "mcpf" in buildNativeMcpfsCommand; path "mount" in packages/farm-cli/src/mcp/mount; module "dry" in module packages/farm-cli; +21 more

## On-demand resources with integrity checks

Resources and skills can be read on demand with local TTL caching; skill files can be checked against SHA-256 digests.

- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "Resources and Agent Skills are read lazily on demand with local TTL caching:"
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "`farm mcp read` serves repeated reads from local disk within that window, and `farm mcp call` clears cached resource reads for the profile right after any tool executes so subsequent reads never return pre-mutation data."
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "`mcpfs` checks each skill file it opens against the digest and byte size `skills/list` gives for it; a skill served by a loader function is listed as `"dynamic"` and read unverified."
- **Delivered by:** _no linked components_

## Native screens from web pages

Farm.js can render an ordinary page as a native Android or iOS screen without shipping a JavaScript engine for that screen.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "The interesting tier is the middle one, because it gets a native screen out of an ordinary web page without shipping a JavaScript engine for it."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Instead of streaming the HTML to a browser, it reads the rendered HTML into a tree of five node types, `View`, `Text`, `Image`, `Pressable` and `TextInput`, plus the forms that submit them."
  - `repository/docs/src/app/blog/native-internals/page.md`: "The shell then draws the tree with plain platform views: nested linear layouts on Android, stack views and attributed labels on iOS."
- **Delivered by:**
  - `packages/farm-native/src/ui::TextInput`, matched on name "TextInput" in packages/farm-native/src/ui.tsx

## Native interactions without page JavaScript

Server-rendered screens support following links and submitting forms, including server actions, without running the page’s code on the phone.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "Nothing on the screen runs your code."
  - `repository/docs/src/app/blog/native-internals/page.md`: "A screen with no JavaScript can still do what HTML does without JavaScript: follow links and submit forms."
  - `repository/docs/src/app/blog/native-internals/page.md`: "The action never runs on the phone, and there is no wrapper to write: the page that works in a browser with JavaScript disabled works on a server screen."
- **Not in the sources:** The quotes do not explicitly say that the forms include server actions.
- **Delivered by:**
  - `packages/farm/src/renderer-client::submitRendererActionForm`, matched on name "submit" in submitRendererActionForm; name "form" in submitRendererActionForm; name "action" in submitRendererActionForm

## Native accessibility and controls

Markup supplies platform accessibility labels and headings, while scrolling, text entry, and pull to refresh use native views.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "**Accessibility comes from the markup.** Headings, `aria-label`, a field's `<label>` and `aria-hidden` become the platform's accessibility headings, labels and hidden flags, so TalkBack and VoiceOver read what a browser's screen reader would."
  - `repository/docs/src/app/blog/native-internals/page.md`: "The shell then draws the tree with plain platform views: nested linear layouts on Android, stack views and attributed labels on iOS."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Scrolling, text entry and pull to refresh are native, because they are native views."
- **Delivered by:** _no linked components_

## Web fallback for routes that cannot render natively

When a route or a particular request cannot be represented as a native screen, Farm.js can show the same page in a WebView instead.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "So Farm.js checks three times, at three different moments, and any doubt sends the route to its web page."
  - `repository/docs/src/app/blog/native-internals/page.md`: "That fallback is the **web twin**: the same `page.tsx`, in a WebView."
  - `repository/docs/src/app/blog/native-internals/page.md`: "A non-empty `unsupported` means the shell shows the web screen for that visit, and so does any answer that is not a tree: a failed request, or a redirect to a sign-in page."
  - `repository/docs/src/app/blog/native-internals/page.md`: "If the runtime fails to start, the bundle is missing, or a screen throws while loading or rendering, the navigator shows the route's `page.tsx` in a WebView instead and logs why."
- **Delivered by:**
  - `packages/farm-jobs/src/runtime::unsupported`, matched on name "unsupported" in packages/farm-jobs/src/runtime.ts

## Native navigation

Farm.js draws mobile navigation natively; the Android shell has shipped.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "Farm.js draws the navigation natively."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Mobile is a preview: the Android shell has shipped, and server screens, React Native screens and the iOS shell run on emulators and simulators in CI, not yet on devices."
- **Delivered by:** _no linked components_

## Selective React Native screens

Planned: Screens needing on-device state, gestures, or animation use React Native on the New Architecture; React Native screens currently run in CI emulators and simulators, not on devices.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "When a screen does need code on the device (state, gestures, animation), it is a React Native screen, and that runs on the New Architecture: Hermes, Fabric, bridgeless."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Mobile is a preview: the Android shell has shipped, and server screens, React Native screens and the iOS shell run on emulators and simulators in CI, not yet on devices."
- **Delivered by:** _no linked components_

## Shared server for mobile and web

Planned: Mobile screens use the same real server as the web; server screens currently run in CI emulators and simulators, not on devices.

- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "Screens talk to the app's real server instead, the same one the web uses."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Mobile is a preview: the Android shell has shipped, and server screens, React Native screens and the iOS shell run on emulators and simulators in CI, not yet on devices."
- **Delivered by:** _no linked components_

## Farm.js integration with automatic deployment setup

OpenShip recognizes Farm.js apps and fills in the build command, output directory, and start command automatically.

- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "OpenShip recognizes a Farm.js app from its config, builds it, and runs it on OpenShip Cloud or a Linux server you own.""
  - `repository/docs/src/app/blog/openship/page.md`: "**Farm.js is now an official OpenShip integration.** Push a repo with a `farm.config.ts`, and OpenShip fills in the build command, the output directory, and the start command for you."
- **Delivered by:** _no linked components_

## Deploy to OpenShip Cloud or your own server

Deploy from Git to OpenShip Cloud or a Linux server you connect.

- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "It deploys from Git to OpenShip Cloud or to any Linux server you connect."
  - `repository/docs/src/app/blog/openship/page.md`: "Then pick a branch and a destination: OpenShip Cloud or your own server."
- **Delivered by:** _no linked components_

## Rollback and HTTPS domain support

Roll back to the previous version, add a domain, and have OpenShip issue its HTTPS certificate.

- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "You can roll back to the previous one."
  - `repository/docs/src/app/blog/openship/page.md`: "**Route.** Add a domain."
  - `repository/docs/src/app/blog/openship/page.md`: "OpenShip issues the HTTPS certificate."
- **Delivered by:** _no linked components_

## Faster keyed-list updates in the benchmark

In this one-table benchmark, Farm.js’s compiler handled a seven-action cycle in 170 ms of main-thread time, versus 293–302 ms for the other builds. The result is specific to this table; the compiler ships more JavaScript, barely speeds up the first render, and leaves some row shapes to React.

- **Sources:**
  - `repository/docs/src/app/blog/react-compilers-compared/page.md`: "Farm.js's compiler takes the list off the reconciler, and a full cycle of seven actions took 170 ms of main-thread time against 293 to 302 ms for the other three.**"
  - `repository/docs/src/app/blog/react-compilers-compared/page.md`: "That's one table, not your app, and Farm.js isn't free: it ships more JavaScript, it barely speeds up the first render, and it leaves [some row shapes](/docs/renderers/react#compiled-keyed-rows-and-react-list-boundaries) to React."
- **Delivered by:**
  - `packages/farm-react/src/compiler-runtime::prepareKeyedRowBindingSetUpdates`, matched on name "updat" in prepareKeyedRowBindingSetUpdates; name "row" in prepareKeyedRowBindingSetUpdates; name "keyed" in prepareKeyedRowBindingSetUpdates; +21 more
  - `benchmarks/react-optimizer/run::mainThreadWindows`, matched on name "thread" in mainThreadWindows; name "main" in mainThreadWindows; path "benchmark" in benchmarks/react-optimizer/run; +9 more

## Use existing Rust and Go handlers as Farm.js API routes

Farm.js serves Rust and Go route files alongside TypeScript routes, using the same URL rules and middleware. This lets teams use existing code without rewriting it in TypeScript or running a separate service.

- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "Until now that meant a rewrite in TypeScript, or a second service and a network hop to reach it."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "**Farm.js now serves `route.rs` and `route.go` next to `route.ts`, through the experimental Polyroute plugin.** You write the handler in Rust or Go, put it where a TypeScript route would go, and Farm.js routes requests to it with the same URL rules and middleware."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "There's no second server and no network hop between Farm.js and your Rust or Go code."
- **Delivered by:** _no linked components_

## Run Rust and Go routes in the Node server

Polyroute compiles routes to WebAssembly for the server output. At runtime they run in the same Node process as TypeScript routes, without a second server or Rust or Go toolchain on the server.

- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "<BlogFigure kind="polyroute-languages" caption="At build time Polyroute compiles each Rust and Go route to a WebAssembly binary that ships in the server output."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "At request time Farm.js runs its middleware, then V8 runs the route's WebAssembly in the same Node process." />"
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "There's no second server and no network hop between Farm.js and your Rust or Go code."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "At run time Node's V8 engine compiles the WebAssembly to machine code and runs it in the same process as your TypeScript routes, so the server needs Node and nothing else: no Rust or Go toolchain."
- **Delivered by:** _no linked components_

## Rust can improve compute-heavy routes

In the cited benchmark, Rust cut p95 latency by 40–47% on a heavy request and roughly doubled throughput at 10 connections. The source cautions that Rust can be slower for light routes and does not speed up time spent waiting on a database or model call.

- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "It doesn't help routes that wait.** A database query or a model call takes as long from Rust as it does from TypeScript, and every call into WebAssembly has a fixed cost."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "On the heavy request, Rust cut p95 latency by 40–47%."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "At 10 connections it roughly doubled throughput, from 188 to 399 requests per second."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "On the light one, Rust was slower: there's almost no work to speed up, so the fixed cost dominates."
- **Delivered by:** _no linked components_

## Server functions can serve as MCP tools

Expose a server function as an MCP tool while reusing the function’s schema, middleware, handler, and error behavior, rather than maintaining a separate implementation.

- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "Your server functions are already MCP tools."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "An agent then calls the same schema, middleware, and handler as your form, and Farm.js keeps the defaults safe.""
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**An MCP tool should be the function your form already calls, with the same schema, the same checks, and the same error rules."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "In Farm.js that is one option on the function and one list in the config."
- **Delivered by:** _no linked components_

## One MCP configuration, no second server

An MCP tool can be enabled by adding the function option and listing it in the app’s MCP configuration.

- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "In Farm.js that is one option on the function and one list in the config."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "This post shows the code, the responses an agent actually gets, and the defaults that keep the tool from becoming a second front door."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "That is the whole change."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "Nobody has to remember the second server, because there isn't one."
- **Delivered by:** _no linked components_

## Sanitized errors for tool callers

Unexpected errors are returned to the caller as sanitized messages, while the real error is kept in the server log.

- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Anything else.** I made the database insert throw the same connection error as before."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "That is the sanitized message a browser gets too."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "The real error went to the server log, where you can read it and the model can't:"
- **Not in the sources:** The quotes show this behavior for a database connection error, not for unexpected errors generally.
- **Delivered by:**
  - `packages/farm-mcp/src/index::unexpectedToolError`, matched on name "unexpect" in unexpectedToolError; name "error" in unexpectedToolError; description "message" in its description; +4 more

## Agents share the app’s functions and authorization

An agent can use the same server functions as the website, pass the same authorization checks, and ship in the same build.

- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "It calls the server functions your pages call, passes the same auth check, and ships in the same build.""
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "It should call the functions your pages call, pass the same auth check, and ship in the same build.**"
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The agent's `refundOrder` and the page's `refundOrder` are the same code from the same commit, so a schema change can't reach one and miss the other."
- **Delivered by:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "agent" in module examples/agent; module "code" in module examples/agent
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## One deployment serves the site and agent APIs

The page, MCP tools, and agent runs can be served by one server process from one build.

- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "`farm build` produced one `.farm/.output` with one server."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The page at `/`, the tools at `/api/mcp`, and the runs at `/api/agent` all came from that one process."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Durable runs can resume after a restart

Finished steps are replayed rather than called again when a run resumes, and an interrupted approval can be completed after the server restarts.

- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "`run.step` saves a step when it finishes, so a run that resumes after a restart replays a finished refund instead of calling it again."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "I stopped the server while the run waited for approval and started it again."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The run was still `interrupted` on `approve-refund`, and Maya's approval after the restart is the one that finished it above."
- **Delivered by:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "approval" in module examples/agent; module "interrupt" in module examples/agent; +5 more
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Approvals can happen in the website

A website can list runs waiting for a person, let that person approve them, and stream run events back to the page.

- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The agent API is a set of ordinary routes, so the website can be the approvals inbox."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The typed client from `agent-unit/client` lists the runs waiting on a person and answers them:"
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "When the support agent started a run, Maya saw one button, `Approve refund for o_123`."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "One click resumed the run and streamed its events back, and `RUN_FINISHED` carried the result:"
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Web apps can run in a native mobile shell

Farm.js wraps the same web source in a native shell with tabs and a stack per tab; pages that can be mapped are rendered as native views, while other screens use a WebView. The Android shell is described as shipping today.

- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "With `farm build --mobile`, Farm.js wraps that same source in a native shell — native tabs, a stack per tab, predictive back — and shows each page on its own screen."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "But for the screens that can, Farm.js renders them as **real native views**, with no WebView at all."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Mobile is a preview — the Android shell ships today, and the rest is on `main` on its way to a release: the iOS shell builds with Xcode and draws native-tier pages with UIKit on a simulator in CI, and the React Native emitter runs on an Android emulator."
- **Not in the sources:** The quotes do not say that screens not mapped to native views use a WebView.
- **Delivered by:**
  - `packages/farm-cli/src/mobile::listFarmMobileNativeScreens`, matched on name "screen" in listFarmMobileNativeScreens; name "native" in listFarmMobileNativeScreens; name "mobile" in listFarmMobileNativeScreens; +14 more

## Automatic screen tier selection

A build-time analyzer chooses a tier for each page, so developers do not have to decide the rendering mode by hand.

- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "You do not decide that by hand."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "A build-time analyzer reads each page and picks a tier for it."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Every route gets a **tier** — the first one nothing rules out:"
- **Delivered by:** _no linked components_

## Web fallback for every route

Every route can fall back to its web screen, and the original page remains available as the web version, making adoption reversible.

- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "The fallback, and the floor: every route works here."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Every route keeps its `page.tsx`, which stays the web version and the fallback, so adopting native is reversible and never leaves a screen with nothing to show."
- **Delivered by:** _no linked components_

## Screens share the app’s backend

Web, server-rendered native, and React Native screens use the same backend, keeping server functions, queries, authentication, and theme in common.

- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "A **web screen** is a WebView showing your page from `mobile.server` — the **same backend, SSR, auth, and data** as the web."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "A **native screen** is drawn from the page your server renders — Android views today, and UIKit on iOS — with no JavaScript on the device."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Because every screen is served by your one backend over HTTP, there is nothing to keep in sync: your server functions, queries, auth, and theme stay the app's, whatever a screen is made of."
- **Delivered by:** _no linked components_

## Specific explanations for tier blockers

When a route is kept off a tier, Farm.js reports each blocker with its file, line, and column.

- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "The rule is deliberately conservative — **any doubt is web** — and every blocker is reported with its file, line, and column, so you can see exactly what keeps a screen off a tier."
- **Delivered by:** _no linked components_

## One framework for web, agents, and native screens

Farm.js gives people, agents, and native screens the same routes, server functions, authentication, and deployment.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Farm.js gives people, agents, and native screens the same routes, server functions, auth, and deploy, and it stays fast where you wait.""
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Farm.js is one framework for all three."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "People, agents, and native screens call the same functions, pass the same auth check, and ship in the same build.**"
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Agents share app functions and ship with the app

An agent can import the same server functions used by people; a server function named with `mcp` is also an MCP tool.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Your agent ships with your app.** An agent is a file in `src/agents`, and a server function with an `mcp` name is also an MCP tool."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Give a server function an `mcp` name and it's a tool too:"
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "An agent is a file that imports the same function:"
- **Not in the sources:** The quotes do not say that the imported server functions are also used by people.
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Every page can provide Markdown to agents

Pages provide Markdown, either rendered from `page.tsx` or returned from `page.md` and `page.mdx` source files.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Every page answers agents.** Ask any page for Markdown and you get Markdown."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Every page has a Markdown version."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "`page.tsx` is rendered and converted to Markdown."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "`page.md` and `page.mdx` return their own source."
- **Delivered by:**
  - `packages/farm/src/markdown::convertHtmlToMarkdown`, matched on name "convert" in convertHtmlToMarkdown; name "markdown" in convertHtmlToMarkdown; name "html" in convertHtmlToMarkdown
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Fast development, builds, and responses

The article reports 566 ms for a first dev page, 667 ms for a build, and 0.70 ms p50 response time in its comparison.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Fast where you wait.** First dev page in 566 ms, build in 667 ms, and p50 response in 0.70 ms."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Farm.js**    |  **0.70 ms** | **667 ms** |     **566 ms**"
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Medians on an Apple M1, Farm.js 0.2.5, Dec 7."
- **Delivered by:** _no linked components_

## Less JavaScript in the browser

The article reports 27.6 KB of JavaScript for Islands compared with 71.0 KB with React Flight.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Less JavaScript.** Islands load 27.6 KB where React Server Components load 71.0 KB."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Islands** (the default with `serverComponents: true`) send the page as HTML once and hydrate only client components."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "27.6 KB of JavaScript instead of 71.0 KB with React Flight."
- **Delivered by:**
  - `docs/src/app/blog/react-compilers-compared/layout::docs/src/app/blog/react-compilers-compared/layout.tsx`, matched on name "compar" in docs/src/app/blog/react-compilers-compared/layout.tsx; module "true" in module docs/src; module "island" in module docs/src; +6 more

## Multiple renderers and API languages

Farm.js supports five page renderers and four API-route languages, including Rust, Go, and Python alongside TypeScript routes.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Your renderer, your language.** Five renderers for pages, four languages for API routes."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Preact, Solid, Vue, and Svelte get the same routing, data, and deploy:"
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Put it in Rust, Go, or Python next to your TypeScript routes:"
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "They compile to WebAssembly, run behind your middleware, and show up in the same generated API client."
- **Delivered by:** _no linked components_

## Web, desktop, and native mobile from one codebase

The article presents web, desktop, and native mobile screens as supported from one codebase.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Every screen.** Web, desktop, and native mobile from one codebase."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "`export const mobile = { presentation: "modal" }` opens a page as a native modal."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "`page.native.tsx` beside a page gives that URL a native screen."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "`mobile.native.auto` draws the pages Farm.js recognizes with native views, without JavaScript on the phone."
- **Delivered by:**
  - `packages/farm-cli/src/mobile::listFarmMobileNativeScreens`, matched on name "screen" in listFarmMobileNativeScreens; name "native" in listFarmMobileNativeScreens; name "mobile" in listFarmMobileNativeScreens; +7 more
  - `packages/farm/src/mobile/config::checkPresentation`, matched on name "presentation" in checkPresentation; path "mobile" in packages/farm/src/mobile/config

## Deploy to a range of hosts

Farm.js supports hosts including Vercel, Cloudflare, Netlify, Node, and Bun, with other Nitro presets also supported.

- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Any host.** Vercel, Cloudflare, Netlify, Node, Bun, and more."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Any other Nitro preset works through `deploy.preset`: Bun, Deno Deploy, AWS Lambda, and more."
- **Delivered by:**
  - `packages/farm-cli/src/deploy::deployNetlify`, matched on name "netlify" in deployNetlify; name "deploy" in deployNetlify; module "cloudflare" in module packages/farm-cli; +10 more

## Post-response server work

Schedule bounded follow-up work with `after()` without adding it to the response time; the queue runs after the response lifecycle finishes.

- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "Use `after()` for short server work that should start once Farm.js has finished the current response."
  - `repository/docs/src/app/docs/after/page.md`: "`after()` does not add its callback to the page's response time."
  - `repository/docs/src/app/docs/after/page.md`: "Callbacks start after the response finishes."
  - `repository/docs/src/app/docs/after/page.md`: "Use `after()` for bounded request follow-up work where low latency matters more than durable execution."
- **Not in the sources:** The quotes do not say that a queue runs after the response lifecycle finishes.
- **Delivered by:** _no linked components_

## Renderer-neutral navigation progress

The progress plugin provides visual feedback during client navigation and works across React, Preact, Solid, Vue, and Svelte apps.

- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "`@farm.js/progress` shows a thin bar at the top of the page while a client navigation is in flight."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "The bar is DOM-only and renderer-neutral, so it works the same for React, Preact, Solid, Vue, and Svelte apps."
- **Delivered by:** _no linked components_

## Configurable navigation feedback

The progress bar can delay its appearance to avoid flashing on fast navigations, and responds to successful, failed, overlapping, and canceled navigations.

- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "The bar appears when a client navigation starts, trickles forward while the new page loads, and completes when the page renders."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "`delayMs` | `150`       | Wait this long before showing the bar, so fast navigations never flash."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation that renders before `delayMs` never shows the bar at all."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation that fails flashes the bar red and then hides it."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A second navigation started while the first is still in flight keeps the bar up and restarts it from the beginning."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation canceled without a new one, such as by a hash link or a link to the current page, completes the bar and hides it."
- **Delivered by:**
  - `packages/farm-progress/src/cancel.test::packages/farm-progress/src/cancel.test.ts`, matched on name "progres" in packages/farm-progress/src/cancel.test.ts; name "cancel" in packages/farm-progress/src/cancel.test.ts; module "flash" in module packages/farm-progress; +6 more

## Web and agent-ready framework

Farm.js is presented as a framework for the web and agents; apps serve server-rendered HTML, a Markdown copy of each page, and llms.txt by default.

- **Sources:**
  - `repository/README.md`: "<p align="center"> <strong>The framework for the web and agents.</strong> </p>"
  - `repository/README.md`: "<p align="center"> Every Farm.js app serves its pages to people and to AI agents: server-rendered HTML, a Markdown copy of each page, and <code>llms.txt</code>, on by default."
- **Delivered by:**
  - `packages/farm/src/llms-txt::createFarmDefaultLlmsTxt`, matched on name "txt" in createFarmDefaultLlmsTxt; name "llm" in createFarmDefaultLlmsTxt; name "default" in createFarmDefaultLlmsTxt
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## MCP tools for agents

Turning on MCP makes server functions available as tools agents can call.

- **Sources:**
  - `repository/README.md`: "Turn on MCP and your server functions become tools agents can call."
- **Delivered by:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

## Flexible rendering and hydration

Choose streaming SSR, static generation, ISR, PPR, or deferred hydration islands route by route.

- **Sources:**
  - `repository/README.md`: "🧩 **Flexible rendering**          | Choose streaming SSR, static generation, ISR, PPR, or deferred hydration islands route by route."
- **Delivered by:** _no linked components_

## Full-stack application primitives

Build with API routes, server functions, middleware, caching, KV storage, cron handlers, OpenAPI, and post-response work.

- **Sources:**
  - `repository/README.md`: "🛠️ **Full-stack primitives**       | Build with API routes, server functions, middleware, caching, KV storage, cron handlers, OpenAPI, and post-response work."
- **Delivered by:** _no linked components_

## Typed routing and server actions

Farm.js provides typed app-directory routing and lets developers write mutations next to components using Server Actions.

- **Sources:**
  - `repository/README.md`: "🔄 **Server Actions**              | Write mutations next to your components with `"use server"`, form actions, optional encrypted bound arguments, and configurable request security."
  - `repository/README.md`: "🧭 **Typed app-directory routing** | Pages, layouts, route groups, dynamic segments, loading states, error boundaries, middleware, and generated route types."
- **Delivered by:** _no linked components_

## Production deployment output

Build deployable server and client output with Nitro-powered adapters and per-route runtime controls.

- **Sources:**
  - `repository/README.md`: "🚀 **Production-ready output**     | Build deployable server and client output with Nitro-powered adapters and per-route runtime controls."
- **Delivered by:** _no linked components_

## First-party integrations

Add authentication, billing, email, jobs, AI, API keys, databases, and provider-owned routes through one typed integration model.

- **Sources:**
  - `repository/README.md`: "🔌 **First-party integrations**    | Add authentication, billing, email, jobs, AI, API keys, databases, and provider-owned routes through one typed integration model."
- **Delivered by:** _no linked components_

## Coverage

- **Statements linked to code:** 91 of 242 · rule: 36/128 · usp: 55/114
- **Artifacts reached from the business:** 73 of 16339 linkable artifacts in the scan
- **How the links were made:** candidates from names, paths, routes and endpoints in your own code, confirmed by the model.

### Reach by area

- Farm: 28 of 7176
- Examples: 5 of 1701
- Farm react: 3 of 1175
- Farm cli: 11 of 810
- Docs: 5 of 615
- Benchmarks: 3 of 602
- Farmjs plugin: 0 of 355
- Create farm app: 0 of 210
- Farm mobile: 2 of 202
- Scripts: 0 of 176
- Page: 0 of 151
- Tests: 1 of 149
- Farm convex: 0 of 148
- Farm stripe: 0 of 134
- Farm content: 0 of 119
- Layout: 0 of 114
- Farm bot: 0 of 112
- Farm jobs: 2 of 103
- Farm sync: 0 of 102
- Farm native: 1 of 97
- Farm mcp: 3 of 89
- Farm preview tunnel: 0 of 87
- Farm preview gateway: 0 of 84
- Farm scripts: 0 of 75
- Farm solid: 2 of 72
- Farm auth: 0 of 68
- Farm vue: 2 of 67
- Home client: 0 of 67
- Farm svelte: 0 of 62
- Farm analyzer: 0 of 60
- Farm strapi: 0 of 60
- Farm search: 0 of 57
- Farm hints: 0 of 54
- Farm autumn: 0 of 49
- Farm email: 0 of 49
- Farm federation: 0 of 47
- Farm pwa: 0 of 42
- Farm webmcp: 0 of 42
- Farm preact: 2 of 41
- Farm devtools: 0 of 39
- Farm sentry: 0 of 38
- Farm integration utils: 0 of 36
- Farm integrations: 0 of 35
- Farm partytown: 0 of 35
- Farm polar: 0 of 34
- Farm health: 0 of 33
- Farm sanity: 0 of 32
- Farm ui: 0 of 32
- Farm agent: 0 of 30
- Farm cf agent: 1 of 28
- Farm msw: 0 of 28
- Farm otel: 0 of 28
- Farm prefetch: 0 of 26
- Farm view transitions: 0 of 26
- Farm ai: 0 of 23
- Farm scroll restoration: 0 of 23
- Farm stylex: 0 of 22
- Farm supabase: 0 of 22
- Farm webhooks: 0 of 22
- Farm desktop: 0 of 19
- Farm unkey: 0 of 18
- Farm auth0: 0 of 17
- Auth form: 0 of 14
- Farm progress: 1 of 14
- Farm renderer tests: 0 of 13
- Farm webhook: 0 of 13
- Greeting: 0 of 13
- Notes: 0 of 13
- Other: 0 of 13
- Playground: 0 of 13
- Farm eve: 1 of 12
- Farm cache redis: 0 of 10
- Success client: 0 of 10
- Tanstack: 0 of 9
- Farm contentful: 0 of 8
- Farm wasm: 0 of 8
- Farm workos: 0 of 8
- Recent: 0 of 7
- Next: 0 of 6
- Not found: 0 of 6
- Browser status: 0 of 5
- Stations: 0 of 5
- Sveltekit: 0 of 5
- Farm swift sample: 0 of 4
- Local demo card: 0 of 4
- Middleware: 0 of 4
- Auth screen: 0 of 3
- Error: 0 of 3
- Farm clerk: 0 of 3
- Federated checkout: 0 of 3
- Reports: 0 of 3
- Scripts demo: 0 of 3
- Analytics demo: 0 of 2
- Chat: 0 of 2
- Counter: 0 of 2
- Dashboard screen: 0 of 2
- Farm authjs: 0 of 2
- Farm better auth: 0 of 2
- Loading: 0 of 2
- Locale switcher: 0 of 2
- Manifest: 0 of 2
- Nuxt: 0 of 2
- Search demo: 0 of 2
- Sign in screen: 0 of 2
- Sign out screen: 0 of 2
- Sign up screen: 0 of 2
- Todo workspace: 0 of 2
- Trails: 0 of 2
- Farm.config: 0 of 1
- Guestbook: 0 of 1
- Public: 0 of 1

### Linked to nothing (151)

- **usp** Renderer-agnostic full-stack framework: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** AOT React compiler for fast pages: The only words that matched a name, path or route are too short to mean one thing (fast, hand, ship, time), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Free and open source: Everything that matched is shared plumbing rather than something a business statement can be about: isPermissiveLicense (its name says it converts or tests a value, which decides nothing on its own).
- **usp** Typed content publishing: 7 candidate(s) were offered and the model confirmed none of them.
- **usp** Local-first data sync: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Composable MCP tools: 8 candidate(s) were offered and the model confirmed none of them.
- **usp** Browser-based WebMCP tools: The only words that matched a name, path or route are too short to mean one thing (user), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Development diagnostics included: The only words that matched a name, path or route are too short to mean one thing (cmd, corn, dev, java, ship, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Multiple renderer options: 7 candidate(s) were offered and the model confirmed none of them.
- **usp** Typed, generated app interfaces: The only words that matched a name, path or route are too short to mean one thing (code, fail, file, help, time, type, writ), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Viby SDK for vibe-coding products: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Start with an API, add screens when needed: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Rust routes through the experimental Polyroute integration: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Existing capabilities in Farm.js 0.1.0: The only words that matched a name, path or route are too short to mean one thing (html, rend, set, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Rust routes in Farm.js: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Automatic native views for recognized pages: The only words that matched a name, path or route are too short to mean one thing (auto, draw, rend, view), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Server-rendered pages with selective hydration: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Vite-powered development and production: The only words that matched a name, path or route are too short to mean one thing (hot, html, rend, set, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** React compiler report: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Agent and tool-call analytics: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Audit and monitor agent discoverability: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Bring-your-own-renderer support: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Machine-readable site discovery: 5 candidate(s) were offered and the model confirmed none of them.
- **usp** Use different UI libraries with Farm.js: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Bring custom renderers to Farm.js: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Server functions callable from browser code: The only words that matched a name, path or route are too short to mean one thing (back, code, like, post, send), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Selective hydration with islands: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Use custom elements with any HTML-capable renderer: The only words that matched a name, path or route are too short to mean one thing (html, rend, set, tag, vite, writ), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Hydrate individual components with islands: The only words that matched a name, path or route are too short to mean one thing (html, rend, set, step, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Renderer-independent routing helpers: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Choose hosted agent services independently: 8 candidate(s) were offered and the model confirmed none of them.
- **usp** Resume the exact paused run: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Continue saved runs after an engine replacement: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** On-demand resources with integrity checks: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Native accessibility and controls: Everything that matched is shared plumbing rather than something a business statement can be about: parseFarmMarkdownHeadings (it is a "parse" helper: it changes the shape of a value and decides nothing); parseMarkdownHeadingsFromLines (it is a "parse" helper: it changes the shape of a value and decides nothing).
- **usp** Native navigation: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Selective React Native screens: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Shared server for mobile and web: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Farm.js integration with automatic deployment setup: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Deploy to OpenShip Cloud or your own server: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Rollback and HTTPS domain support: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Use existing Rust and Go handlers as Farm.js API routes: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Run Rust and Go routes in the Node server: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Rust can improve compute-heavy routes: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Server functions can serve as MCP tools: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** One MCP configuration, no second server: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Automatic screen tier selection: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Web fallback for every route: The only words that matched a name, path or route are too short to mean one thing (back, keep, scre, show, stay, tsx, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Screens share the app’s backend: 8 candidate(s) were offered and the model confirmed none of them.
- **usp** Specific explanations for tier blockers: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Fast development, builds, and responses: The only words that matched a name, path or route are too short to mean one thing (dev, fast, time, wait), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Multiple renderers and API languages: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Post-response server work: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Renderer-neutral navigation progress: The only words that matched a name, path or route are too short to mean one thing (bar, dom, html, rend, set, show, vite, vue, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Flexible rendering and hydration: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Full-stack application primitives: The only words that matched a name, path or route are too short to mean one thing (cach, cron, full, post, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Typed routing and server actions: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Production deployment output: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "build", "client", "route", "serv" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **usp** First-party integrations: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The agent-readiness check reports Agent cards and WebMCP but does not score them.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Production content is served as a validated build-time snapshot; publishing changes requires a rebuild rather than live CMS reads on every request.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** An MCP `mcp.tools` list selects the entire tool catalog and replaces automatic discovery; enabling MCP does not expose every route automatically.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** MCP tool discovery and execution use the same authorization allowlist, and endpoint middleware continues to protect direct API access.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The application remains responsible for row-level checks and sensitive actions; a tool's read-only hint does not grant permission.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** WebMCP does not remove the need for server authorization. Tools that spend money, publish, or delete data still require the application's authorization and confirmation flow.: The only words that matched a name, path or route are too short to mean one thing (data, flow, need), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Patch releases fix bugs and do not break stable APIs, configuration, generated route types, or production output.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** A minor release may change a stable API only after it was deprecated in an earlier minor release, kept working, and documented with a migration path.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Experimental features are opt-in, may change in any release, and have no cost when disabled.: The only words that matched a name, path or route are too short to mean one thing (stay), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Stable integrations promise compatibility for their Farm.js factory, configuration, routes, and typed callers; the external service remains subject to its own SDK and API contract.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** SDK instances and credentials belong on the server, not in browser code.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** The React compiler and server components are independent opt-in choices; the compiler is enabled with `react({ compiler: true })`, and server components with the top-level `serverComponents` option.: The only words that matched a name, path or route are too short to mean one thing (stay, true, turn), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The old `experimental` option spellings continue to work and log a deprecation warning.: The only words that matched a name, path or route are too short to mean one thing (log, warn, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** For an API-only app, setting `renderer` to `false` disables the React install, page renderer, and browser bundle. Adding a page or layout in this mode causes Farm.js to name the offending files at startup or build time.: The only words that matched a name, path or route are too short to mean one thing (add, file, html, mode, name, put, rend, set, sett, time, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The Rust handler determines which HTTP methods it accepts.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Call Rust routes with `fetch`; the TypeScript client generator cannot infer their schema.: The only words that matched a name, path or route are too short to mean one thing (rust, type), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Removing the Polyroute plugin turns Rust route discovery off.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The initial verified Rust-route combination is a Node server with Polyroute’s default V8 WebAssembly runtime.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A non-React renderer must declare its islands capability to use islands mode.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** An app using Flight should carry `{ mode: "rsc" }` explicitly; changing it to `true` selects a different transport.: The only words that matched a name, path or route are too short to mean one thing (mode, rsc, true), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The React compiler is off when omitted or set to `false`; `true` enables inference with safe fallback, and an options object enables it with overrides.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Local production jobs require persistent storage and a timer or tick endpoint for due work.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The compiler accepts the old option spelling with a warning; supplying both the old and new spellings is an error.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Enabling server components does not enable the compiler transform; the compiler can also be used with ordinary React pages.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Use persistent run storage for an agent deployment that needs durable runs.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A preview tunnel requires the local app and CLI to remain running.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Analytics requires a project-scoped FARMJS_API_KEY with analytics:write.: The only words that matched a name, path or route are too short to mean one thing (scop), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Guarded pages require a compatible runtime and adapter.: The only words that matched a name, path or route are too short to mean one thing (need), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The beta supports up to five monitored sites per organization, with daily, weekly, monthly, or custom scan intervals.: The only words that matched a name, path or route are too short to mean one thing (beta, scan, site), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Discovery does not grant permission to read or act on a resource.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** MCP tool discovery is scoped to the caller, and a caller who is not authorized for a tool cannot call it.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A renderer integration must provide six named server exports, four client exports, and one Vite export.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A page or layout that starts with "use client" hydrates in the browser; one without it stays plain server HTML.: The only words that matched a name, path or route are too short to mean one thing (html, stay), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** For apps without React, import from Farm.js core subpaths rather than the root `@farm.js/core` entry, which imports React.: The only words that matched a name, path or route are too short to mean one thing (core, html, rend, root, rule, set, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Define server functions in their own module.: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "serv" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **rule** For a custom file format, list its extension in `componentExtensions` and compile each file into an ordinary module whose default export is the component.: The only words that matched a name, path or route are too short to mean one thing (ask, file, leaf, list, rend, vite), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** If a module exports `hydrate`, its value must be the literal `true` or `false`; other expressions stop the build with an error.: Everything that matched is shared plumbing rather than something a business statement can be about: isSafeKeyedMapConstDeclaration (its name says it converts or tests a value, which decides nothing on its own).
- **rule** A renderer must opt in to islands for Farm.js islands to work with it.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Leaf’s synchronous `renderToString()` does not accept async components; use streaming for those components.: The only words that matched a name, path or route are too short to mean one thing (leaf), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The `renderer` setting in `farm.config.ts` applies to every page and layout; an app has one renderer.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Farm.js `rsc` mode requires React because it uses React’s Flight protocol.: The only words that matched a name, path or route are too short to mean one thing (mode, rsc), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A custom element sets `aria-pressed` in the browser after upgrade; the server HTML contains only what was written into it, so write the attribute there to match `default-pressed`.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Since 0.1.81, a `hydrate` value Farm.js cannot read stops the build rather than silently skipping hydration.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** With `storage: "farmjs"`, Infra stores agent run state.: The only words that matched a name, path or route are too short to mean one thing (file, host, stor), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** With hosted wake-ups, Infra calls the deployment when a run is due, and the app runs the agent code.: The only words that matched a name, path or route are too short to mean one thing (code, due, file, host, key, url, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** When a run reaches `run.interrupt`, its question appears under Agents → Approvals. An organization owner or admin can approve, reject, add a note, or cancel the run.: 4 candidate(s) were offered and the model confirmed none of them.
- **rule** Infra sends a signed callback to the deployment, and the engine resumes the exact paused run with the answer. A late answer cannot resume a later pause with the same name.: The only words that matched a name, path or route are too short to mean one thing (answ, late, name, send, sign), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** An app can keep runs in Redis and use Infra for approvals by setting `AGENT_UNIT_CLOCK=local`; the app’s timers or a scheduled sweep recover runs and wake sleeping work.: 8 candidate(s) were offered and the model confirmed none of them.
- **rule** By default, `agent-unit dev` stores runs on disk and does not contact Infra.: The only words that matched a name, path or route are too short to mean one thing (dev, disk, file, stor, unit), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** `sendReminder` is the app’s delivery function and uses the key to send once.: The only words that matched a name, path or route are too short to mean one thing (key), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** For hosted callbacks, the deployment’s public HTTPS URL must be configured, and callback routes must be reachable through deployment protection and middleware.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** On Node, Bun, and Deno, in-process timers also handle due work; Cloudflare’s Durable Objects runtime uses its own alarms.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Callers only see and read skills their principal is authorized to access; unknown skill names fail closed.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** For public servers, static skills are mirrored at the well-known agent-skills index; authenticated servers keep them behind authorization.: 4 candidate(s) were offered and the model confirmed none of them.
- **rule** The server and Farm.js MCP client fail closed when a skill digest does not match.: The only words that matched a name, path or route are too short to mean one thing (clos, fail), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The bearer-token option stores the environment-variable name in profiles.json, not the secret itself.: 4 candidate(s) were offered and the model confirmed none of them.
- **rule** After a tool executes, farm mcp call clears cached resource reads for that profile so subsequent reads do not return pre-mutation data.: The only words that matched a name, path or route are too short to mean one thing (cach, data, disk), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Routes work on the web; the web page is the fallback when native rendering is unavailable.: The only words that matched a name, path or route are too short to mean one thing (back, end, html, path, rend, send, set, time, tsx, vite, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A route marked as requiring native rendering fails the build with blockers rather than silently falling back.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** If a request’s output contains unsupported content, or does not produce a renderable tree, show the web screen for that visit.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** If a React Native runtime fails to start, its bundle is missing, or a screen errors while loading or rendering, show that route’s page in a WebView and log why.: Everything that matched is shared plumbing rather than something a business statement can be about: isNavigatorOnline (its name says it converts or tests a value, which decides nothing on its own).
- **rule** OpenShip identifies a Farm.js app using both a root Farm.js config file and @farm.js/core or @farm.js/cli in dependencies or devDependencies.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The app's own build and start scripts take precedence over OpenShip's defaults.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** openship.json is optional with the default output directory; use it to specify a moved output directory.: 5 candidate(s) were offered and the model confirmed none of them.
- **rule** The default Farm.js output is .farm/.output, started with node .farm/.output/server/index.mjs on port 3000, or the host-provided PORT.: The only words that matched a name, path or route are too short to mean one thing (host, mjs, node, port, set), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Runtime secrets are set in OpenShip, not in the repository; Farm.js reads them from the host environment at server startup.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Farm.js builds require @farm.js/cli, so devDependencies must remain installed during the build.: The only words that matched a name, path or route are too short to mean one thing (cli, keep, need), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Rust and Go API routes require the experimental Polyroute plugin to be installed and opted into.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The build machine needs the toolchain for each language used; the machine running the build needs only Node.: The only words that matched a name, path or route are too short to mean one thing (need, node, runn), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A function is not exposed as an MCP tool unless it is listed in `mcp.tools`, and tools are not reachable without `authorize`.: The only words that matched a name, path or route are too short to mean one thing (list, stay), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The tools returned by `authorize` determine which tools a caller may use; descriptive hints do not grant permission.: The only words that matched a name, path or route are too short to mean one thing (list, stop), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** When `authorize` returns `false`, the request receives a 401 response with `WWW-Authenticate: Bearer`.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** A read-only token sees only the tools authorized for it; attempting to call a hidden tool returns the same not-found response as an unknown tool.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** A JSON-RPC batch containing more than 25 messages is rejected before authorization, and arguments with more than 10,000 array elements or object members are rejected before the function runs.: 4 candidate(s) were offered and the model confirmed none of them.
- **rule** Invalid input, such as an incorrectly formatted email, is refused before the function handler runs.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Agents may look up orders and start runs; only people may approve or cancel runs.: The only words that matched a name, path or route are too short to mean one thing (file, look, ord), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** An agent cannot approve its own run; a person with a session can approve it.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A signed-out browser cannot use protected refund or agent-list actions.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** A route receives the first tier that nothing rules out: static, mappable content with no device JavaScript can be native; hooks or handlers lead to React Native; a hard blocker leaves the route on web.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Every route has a web screen as a fallback.: The only words that matched a name, path or route are too short to mean one thing (keep, scre, show, stay, tsx, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** If a developer asks for a specific screen to be native and it cannot meet the requirements, the build fails with the blockers.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Do not report a vulnerability in a public issue; email the team with the affected package and version, what an attacker can do, and reproduction steps.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** `after()` callbacks do not add to response time and start after the response finishes; for streamed responses, they wait until the body is sent or the stream closes.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Callbacks run one at a time in registration order. A callback may enqueue another callback, which joins the end of the queue; calling `after()` after the queue has finished throws.: Everything that matched is shared plumbing rather than something a business statement can be about: isNameHeldByAnotherOwner (its name says it converts or tests a value, which decides nothing on its own).
- **rule** A callback error is logged, does not change the response, and does not stop later callbacks from running.: The only words that matched a name, path or route are too short to mean one thing (logg, runn, stop), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Request-local async context active when a callback is registered is preserved for that callback.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Calling `after()` outside an active server request throws a runtime error.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** `after()` does not provide durable storage, retries, or exactly-once delivery. Use the Jobs Integration for durable retries, long-running work, queues, visibility, or recovery.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** The progress bar covers client navigations only; it does not change initial-page-load behavior.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A navigation that completes before `delayMs` does not show the bar. A failed navigation flashes it red before it hides.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** A second navigation started while one is in flight keeps the bar visible and restarts it from the beginning. A canceled navigation without a replacement completes and hides the bar.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Configure navigation progress with one `progress()` instance per app.: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "app" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.

## Gaps

- ⚠️ USP "Convex and Strapi integrations" was dropped: no grounded source.
- ⚠️ USP "Background job runtimes" was dropped: no grounded source.
- ⚠️ USP "Request protection" was dropped: no grounded source.
- ⚠️ USP "Navigation and metadata features" was dropped: no grounded source.
- ⚠️ USP "Markdown features" was dropped: no grounded source.
- ⚠️ Rule "`safeFetch` is available only in Node environments.…" was dropped: no grounded source.
