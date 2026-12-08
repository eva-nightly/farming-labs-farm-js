# Business rules

_Each rule is sourced verbatim, marked verifiable (yes/no), and linked to the components it governs._

### Rule 1

Agent features should answer clearly and stay on the topic the developer asked about.

- **Verifiable:** ❌ no
- **Sources:**
  - `business.md`: "Agent features should answer clearly and stay on the topic the developer asked about."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 2

Patch releases keep stable APIs working, and a minor release removes a stable API only after deprecating it first.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/about/page.md`: "The [stability policy](/docs/stability) says what each release line covers: patch releases keep stable APIs working, and a minor release removes a stable API only after deprecating it first."
- **Components:**
  - `packages/farm-jobs/src/index::warnDeprecatedLegacyEnvelope`, matched on name "deprecat" in warnDeprecatedLegacyEnvelope

### Rule 3

The agent-readiness check reports Agent cards and WebMCP but does not score them.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/agents/check/page.md`: "Agent card                   | `/.well-known/agent-card.json`. Reported, not scored, while the specs settle. | 0"
  - `repository/docs/src/app/agents/check/page.md`: "WebMCP                       | Tools the page registers for in-browser agents. Reported, not scored.         | 0"
- **Components:** _no linked components_

### Rule 4

Discovering a site or its tools does not grant permission to act; the app still authorizes every action.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "Discovery never grants permission; your app still authorizes every action."
  - `repository/docs/src/app/agents/page.md`: "Discovery does not guarantee indexing by every agent and does not grant authorization to act."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 5

MCP-exposed API routes retain their validation and middleware under a shared authorization policy.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "Each route keeps its validation and middleware, under one shared authorization policy."
- **Not in the sources:** The quote does not specify that these routes are MCP-exposed API routes.
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 6

WebMCP tools call same-origin APIs using the user's own session, in browsers that support WebMCP.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/agents/page.md`: "**WebMCP (experimental).** Components register named tools while the page is open."
  - `repository/docs/src/app/agents/page.md`: "They call your same-origin APIs with the user's own session, in browsers that support WebMCP."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 7

Production content is served as a validated build-time snapshot; publishing changes requires a rebuild rather than live CMS reads on every request.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Local edits are watched in development; production serves a validated, bundled snapshot."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Production remains a build-time snapshot: publish changes through a rebuild, rather than expecting live CMS reads on every request."
- **Components:** _no linked components_

### Rule 8

An MCP `mcp.tools` list selects the entire tool catalog and replaces automatic discovery; enabling MCP does not expose every route automatically.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "That list selects the whole catalog; it replaces automatic discovery rather than adding to it."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Enabling MCP never exposes every route automatically."
- **Components:** _no linked components_

### Rule 9

MCP tool discovery and execution use the same authorization allowlist, and endpoint middleware continues to protect direct API access.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The same allowlist controls discovery and execution: guessing a hidden tool name does not bypass it."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Endpoint middleware still protects direct API access."
- **Components:** _no linked components_

### Rule 10

The application remains responsible for row-level checks and sensitive actions; a tool's read-only hint does not grant permission.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Standalone tools receive the authorized principal, and your app remains responsible for row-level checks and sensitive actions."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "A tool's read-only hint is not a permission."
- **Components:** _no linked components_

### Rule 11

WebMCP does not remove the need for server authorization. Tools that spend money, publish, or delete data still require the application's authorization and confirmation flow.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Server authorization is still required."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Tools that spend money, publish, or delete data still need the application's authorization and confirmation flow."
- **Components:** _no linked components_

### Rule 12

Patch releases fix bugs and do not break stable APIs, configuration, generated route types, or production output.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Patch releases (`0.1.1`, `0.1.2`) fix bugs."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "They do not break stable APIs, configuration, generated route types, or production output."
- **Components:** _no linked components_

### Rule 13

A minor release may change a stable API only after it was deprecated in an earlier minor release, kept working, and documented with a migration path.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "A minor release (`0.2.0`) can change a stable API, but only after that API was deprecated in an earlier minor release, kept working, and documented with a migration path."
- **Components:** _no linked components_

### Rule 14

Experimental features are opt-in, may change in any release, and have no cost when disabled.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Experimental features stay opt-in, can change in any release, and cost nothing when they are off."
- **Components:** _no linked components_

### Rule 15

Stable integrations promise compatibility for their Farm.js factory, configuration, routes, and typed callers; the external service remains subject to its own SDK and API contract.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Stable integrations promise compatibility for their Farm.js factory, configuration, routes, and typed callers."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The external service still follows its own SDK and API contract."
- **Components:** _no linked components_

### Rule 16

SDK instances and credentials belong on the server, not in browser code.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Set your secret key and an existing Stripe price ID on the server; set `STRIPE_WEBHOOK_SECRET` to verify incoming webhook events."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "The SDK instance and credentials never belong in browser code."
- **Not in the sources:** The quotes do not say that SDK instances belong on the server.
- **Components:** _no linked components_

### Rule 17

When integrating another agent framework, match its client protocol and runtime requirements; this integration path does not imply a built-in adapter for every SDK.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Match the framework's client protocol and runtime requirements; this is an integration path, not a claim that every agent SDK has a built-in adapter."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 18

Do not treat same-origin routing as authentication. Protect agent HTTP and WebSocket entry points, authorize sensitive tools within the agent runtime, and keep model credentials on the server.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Same-origin routing is not authentication."
  - `repository/docs/src/app/blog/0.1.0/page.md`: "Protect agent HTTP and WebSocket entry points, authorize sensitive tools inside the agent runtime, and keep model credentials on the server."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 19

The React compiler and server components are independent opt-in choices; the compiler is enabled with `react({ compiler: true })`, and server components with the top-level `serverComponents` option.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "**Farm.js 0.2 promotes the React compiler and server components out of experimental configuration.** Those are two independent choices."
  - `repository/docs/src/app/blog/0.2/page.md`: "Both stay opt-in: `react({ compiler: true })` turns on the compiler, and the top-level `serverComponents` turns on server components."
- **Components:** _no linked components_

### Rule 20

The old `experimental` option spellings continue to work and log a deprecation warning.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The old `experimental` spellings still work and log a deprecation warning."
- **Components:** _no linked components_

### Rule 21

For an API-only app, setting `renderer` to `false` disables the React install, page renderer, and browser bundle. Adding a page or layout in this mode causes Farm.js to name the offending files at startup or build time.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Set it to `false` and Farm.js builds an API server: no React install, page renderer, or browser bundle."
  - `repository/docs/src/app/blog/0.2/page.md`: "Put a page or layout into this app and Farm.js names the offending files at startup or build time."
- **Components:** _no linked components_

### Rule 22

In the checkout example, a payment event resumes the run only when its order ID matches the checkout’s order ID.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The checkout function in `src/agents/checkout.ts` waits for a `payment.succeeded` event with the same order ID."
  - `repository/docs/src/app/blog/0.2/page.md`: "The `match` condition ensures another order’s payment cannot resume this checkout."
- **Components:**
  - `examples/agent/src/agents/checkout::examples/agent/src/agents/checkout.ts`, matched on path "src/agents/checkout.ts" in examples/agent/src/agents/checkout.ts
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 23

In the refund example, the run pauses for a decision and resumes when the caller supplies that decision.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The refund agent uses `run.interrupt` to pause for a decision."
  - `repository/docs/src/app/blog/0.2/page.md`: "Once it reports `interrupted`, the caller supplies the decision at `POST /api/agent/runs/<run-id>/resume`."
  - `repository/docs/src/app/blog/0.2/page.md`: "The run resumes and returns `"refunded bag-order-123"`."
- **Components:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "interrupt" in module examples/agent; module "paus" in module examples/agent; +5 more
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 24

The Rust handler determines which HTTP methods it accepts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The Rust handler decides which methods it accepts."
- **Components:** _no linked components_

### Rule 25

Call Rust routes with `fetch`; the TypeScript client generator cannot infer their schema.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Use `fetch` to call it: the TypeScript client generator cannot infer the schema from Rust."
- **Components:** _no linked components_

### Rule 26

Removing the Polyroute plugin turns Rust route discovery off.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Removing the plugin turns Rust discovery off."
- **Components:** _no linked components_

### Rule 27

The initial verified Rust-route combination is a Node server with Polyroute’s default V8 WebAssembly runtime.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The initial verified combination is a Node server with Polyroute's default V8 WebAssembly runtime."
- **Components:** _no linked components_

### Rule 28

With islands enabled, `true` selects islands by default; `{ mode: "islands" }` selects it explicitly, while `{ mode: "rsc" }` selects React Flight and requires the React RSC packages.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "`true`                | Turns on islands. This is the default engine **when you enable the feature**."
  - `repository/docs/src/app/blog/0.2/page.md`: "`{ mode: "islands" }` | Selects islands explicitly. React pages arrive as HTML with ISLX markers for client components. A custom renderer can implement islands through its own adapter."
  - `repository/docs/src/app/blog/0.2/page.md`: "`{ mode: "rsc" }`     | Selects React Flight. React reconstructs the tree from the Flight payload. This mode needs the React RSC packages."
- **Components:**
  - `benchmarks/rsc-transport/run::renderOpaqueHtmlFlight`, matched on name "flight" in renderOpaqueHtmlFlight; name "html" in renderOpaqueHtmlFlight; path "rsc" in benchmarks/rsc-transport/run; +6 more

### Rule 29

A non-React renderer must declare its islands capability to use islands mode.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "A non-React renderer must declare its islands capability to use that mode."
- **Components:** _no linked components_

### Rule 30

An app using Flight should carry `{ mode: "rsc" }` explicitly; changing it to `true` selects a different transport.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "An app using Flight should carry `{ mode: "rsc" }` across explicitly; changing that value to `true` selects a different transport."
- **Components:** _no linked components_

### Rule 31

The React compiler is off when omitted or set to `false`; `true` enables inference with safe fallback, and an options object enables it with overrides.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "`compiler`      | Omitted or `false`: off | `true` enables inference with safe fallback. An options object enables it with your overrides."
- **Components:** _no linked components_

### Rule 32

Compiler annotation mode selects components deliberately; its default directive is `"use compiler"`, and `directive` can rename it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "`mode`          | `"infer"`               | Choose `"annotation"` to select components deliberately. Its default directive is `"use compiler"`; `directive` can rename it in annotation mode."
- **Components:**
  - `packages/farm-react/src/index::DEFAULT_COMPILER_DIRECTIVE`, matched on name "directive" in DEFAULT_COMPILER_DIRECTIVE; name "default" in DEFAULT_COMPILER_DIRECTIVE; name "compil" in DEFAULT_COMPILER_DIRECTIVE; +4 more

### Rule 33

Destructive work requires explicit approval.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Preview changes before applying them, check live schemas, and require explicit approval for destructive work."
- **Components:**
  - `packages/farm/src/schema-extend::describeSchemaExtensionApproval`, matched on name "approval" in describeSchemaExtensionApproval; name "schema" in describeSchemaExtensionApproval
  - `packages/farm/src/schema-foreign-keys::describeForeignKeyApproval`, matched on name "approval" in describeForeignKeyApproval; path "schema" in packages/farm/src/schema-foreign-keys

### Rule 34

Local production jobs require persistent storage and a timer or tick endpoint for due work.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Local production jobs need persistent storage and a timer or tick endpoint for due work."
- **Components:** _no linked components_

### Rule 35

The compiler accepts the old option spelling with a warning; supplying both the old and new spellings is an error.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "For an older app, replace `react({ experimental: { compiler: true } })` with `react({ compiler: true })`."
  - `repository/docs/src/app/blog/0.2/page.md`: "The current beta accepts the old spelling with a warning; supplying both is an error."
- **Components:** _no linked components_

### Rule 36

Enabling server components does not enable the compiler transform; the compiler can also be used with ordinary React pages.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Enabling server components does not enable this transform, and you can use the compiler with ordinary React pages."
- **Components:** _no linked components_

### Rule 37

Use persistent run storage for an agent deployment that needs durable runs.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Use persistent run storage for that deployment."
- **Not in the sources:** The quote does not say this is an agent deployment that needs durable runs.
- **Components:** _no linked components_

### Rule 38

A preview tunnel requires the local app and CLI to remain running.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The tunnel needs the local app and CLI to stay running."
- **Components:** _no linked components_

### Rule 39

Analytics requires a project-scoped FARMJS_API_KEY with analytics:write.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "To start analytics, give the server a project-scoped `FARMJS_API_KEY` with `analytics:write`."
- **Components:** _no linked components_

### Rule 40

Guarded pages require a compatible runtime and adapter.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "Guarded pages need a compatible runtime and adapter."
- **Components:** _no linked components_

### Rule 41

The beta supports up to five monitored sites per organization, with daily, weekly, monthly, or custom scan intervals.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/0.2/page.md`: "The beta supports five sites per organization, with daily, weekly, monthly, or custom intervals."
- **Not in the sources:** The quote does not say the five sites are a maximum or explicitly describe them as monitored.
- **Components:** _no linked components_

### Rule 42

Discovery does not grant permission to read or act on a resource.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "The principle this adds up to: **discovery never grants permission.** Which brings us to the layer where that principle has to survive contact with a write."
- **Components:** _no linked components_

### Rule 43

Markdown responses must preserve the route’s access behavior: a signed-in caller receives their authorized content, while an anonymous caller receives the route’s redirect.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "**A page's Markdown is the same response that caller would have gotten for the HTML.** Not a copy that forgot about your guard."
  - `repository/docs/src/app/blog/agent-native/page.md`: "The mirror redirects, because the page redirects."
  - `repository/docs/src/app/blog/agent-native/page.md`: "A signed-in caller gets their own account as Markdown; an anonymous one gets the sign-in redirect, in both representations."
- **Components:**
  - `packages/farm/src/markdown::createMarkdownMirrorResponse`, matched on name "mirror" in createMarkdownMirrorResponse; name "markdown" in createMarkdownMirrorResponse; name "response" in createMarkdownMirrorResponse
  - `packages/farm/src/markdown::preserveMarkdownResponseControlHeaders`, matched on name "preserve" in preserveMarkdownResponseControlHeaders; name "markdown" in preserveMarkdownResponseControlHeaders; name "response" in preserveMarkdownResponseControlHeaders
  - `packages/farm/src/markdown::preserveMarkdownResponseCookies`, matched on name "preserve" in preserveMarkdownResponseCookies; name "markdown" in preserveMarkdownResponseCookies; name "response" in preserveMarkdownResponseCookies

### Rule 44

Generated indexes must fetch pages without cookies, authorization, custom headers, or client IP; guarded pages must not expose a body, and may be omitted from the listing when even their title should not appear.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "The generated indexes go further: they fetch each page with a fresh request carrying no cookies, no `Authorization`, no custom headers, and no client IP — so a guarded page keeps its title and URL in `llms-full.txt` but arrives with no body."
  - `repository/docs/src/app/blog/agent-native/page.md`: "Drop it from the listing entirely when even the title is too much:"
- **Components:**
  - `packages/farm/src/vite::farmLlmsTxtGeneratedPaths`, matched on name "txt" in farmLlmsTxtGeneratedPaths; name "llm" in farmLlmsTxtGeneratedPaths; name "generat" in farmLlmsTxtGeneratedPaths

### Rule 45

MCP tool discovery is scoped to the caller, and a caller who is not authorized for a tool cannot call it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The tool catalog is per caller.** `authorize` returns which tools this caller has, so discovery itself is scoped."
  - `repository/docs/src/app/blog/agent-native/page.md`: "A reader asking `tools/list` sees one tool; the writer sees two:"
  - `repository/docs/src/app/blog/agent-native/page.md`: "**A refusal is a refusal.** The reader calling the tool it cannot see does not get a filtered result; it gets nothing to call:"
- **Components:** _no linked components_

### Rule 46

MCP tool calls must run the endpoint’s own middleware and integration guards, and use its schema and validation.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The schema came from the route.** That `enum` is the `z.enum(["active", "planned"])` on the endpoint's query, converted to JSON Schema."
  - `repository/docs/src/app/blog/agent-native/page.md`: "**The route's own pipeline runs.** A tool call is a request for the endpoint's path, carrying the agent's headers, so the middleware and integration guards protecting that path run first — exactly as they do for a direct `POST`."
  - `repository/docs/src/app/blog/agent-native/page.md`: "And when the model invents a bad argument, your validator catches it, with your message:"
- **Components:**
  - `packages/farm/src/__tests__/mcp-endpoint-middleware.test::expectToolsMatchDirectRequests`, matched on name "direct" in expectToolsMatchDirectRequests; name "request" in expectToolsMatchDirectRequests; path "endpoint" in packages/farm/src/__tests__/mcp-endpoint-middleware.test; +1 more

### Rule 47

A completed `run.step` is replayed from the run journal after a restart, so it does not charge the card twice.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "`run.step` runs once and is replayed from the run's journal afterwards, so a restart does not charge the card twice."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 48

A `run.interrupt` pauses a run until an answer arrives and persists across restarts and deploys.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "`run.interrupt` pauses the run until an answer arrives, across restarts and deploys — the human approval is part of the program, not a callback you wire around it."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 49

Agents exposed through MCP and endpoint-backed tools use the same app authorization.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "A caller that speaks MCP gets the durable agents in the same vocabulary as the endpoint-backed tools from the previous section, and the same app authorizes both."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 50

When describing a form, use browser submission behavior: a missing `action` targets the current page, disabled controls are omitted, and password and file inputs do not carry values.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "Read from the rendered page, with a browser's own rules: a missing `action` submits to the page, disabled controls are left out because a browser would not submit them, password and file inputs never carry a value."
- **Components:**
  - `packages/farm/src/renderer-client::submitRendererActionForm`, matched on name "submit" in submitRendererActionForm; name "form" in submitRendererActionForm; name "action" in submitRendererActionForm
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 51

When a form target is also exposed as an MCP tool, its form entry names that tool.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "When the form's target is also exposed as an MCP tool, the entry names the tool — the agent can stop reverse-engineering your form and call the typed thing instead."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 52

`farm agent check` probes a running app over HTTP; an advertised but broken surface causes a failure and non-zero exit.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/agent-native/page.md`: "`farm agent check` probes a running app over HTTP the way an agent meets it, so it works the same against `farm dev`, `farm start`, or production:"
  - `repository/docs/src/app/blog/agent-native/page.md`: "A surface that is switched off is reported with the config that turns it on; a surface that is _advertised but broken_ — an OpenAPI spec in your catalog that 404s — fails and exits non-zero, so you can put it in CI with `--json`."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 53

A renderer integration must provide six named server exports, four client exports, and one Vite export.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js reads six named exports:"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js needs four of these: `createElement` and `Suspense` build the same tree in the browser, and the other two make roots:"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The Vite module exports one function, `createFarmRendererPlugin()`."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "That's all eleven required exports: six on the server, four in the client, and one in Vite."
- **Components:** _no linked components_

### Rule 54

A page or layout that starts with "use client" hydrates in the browser; one without it stays plain server HTML.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "A page or layout that starts with `"use client"` hydrates in the browser."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "One without it stays plain server HTML."
- **Components:** _no linked components_

### Rule 55

For apps without React, import from Farm.js core subpaths rather than the root `@farm.js/core` entry, which imports React.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "One rule for apps without React: **import from core's subpaths**, such as `@farm.js/core/api`, `@farm.js/core/server-fn`, and `@farm.js/core/renderer-client`."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The root `@farm.js/core` entry imports React."
- **Components:** _no linked components_

### Rule 56

Enable the required flag to use server functions with a custom renderer; without it, a browser import of a server function stops the build with `CLIENT_SERVER_FUNCTION`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "With a custom renderer, turn it on with one flag:"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Without the flag, a browser import of a server function stops the build with `CLIENT_SERVER_FUNCTION`."
- **Components:**
  - `packages/farm/src/server-query-boundary::createServerFnBoundaryDiagnostic`, matched on name "CLIENT_SERVER_FUNCTION" in the code of packages/farm/src/server-query-boundary.ts

### Rule 57

Define server functions in their own module.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Define server functions in their own module."
- **Components:** _no linked components_

### Rule 58

For a custom file format, list its extension in `componentExtensions` and compile each file into an ordinary module whose default export is the component.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js asks two things of it:"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**List the extension** in `componentExtensions`."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "That's how Farm.js's route scanner knows `page.leaf` is a page."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**Compile each file** in your Vite plugin into an ordinary module, whose default export is the component:"
- **Components:** _no linked components_

### Rule 59

If a module exports `hydrate`, its value must be the literal `true` or `false`; other expressions stop the build with an error.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Farm.js reads hydration settings from the source before your compiler runs."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "If you use `export const hydrate`, give it a literal `true` or `false`."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "An expression like `!0` stops the build with an error that names the file."
- **Not in the sources:** The quotes give `!0` as an example but do not say that every other expression stops the build.
- **Components:** _no linked components_

### Rule 60

To stream, export a supported stream renderer and enable streaming in the descriptor’s capabilities, and in the server module’s capabilities if it exports them.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "To stream, export one of these from the server module, and turn on its flag in the descriptor's `capabilities.streaming` (and in the server module's `capabilities`, if it exports one):"
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**`renderToReadableStream(element, options)`** returns a Web `ReadableStream` of HTML."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**`renderToPipeableStream(element, callbacks)`** returns an object with `pipe(destination)`, for Node streams."
- **Components:**
  - `packages/farm-vue/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +13 more
  - `packages/farm-solid/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +11 more
  - `packages/farm-vue/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +13 more
  - `packages/farm-solid/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +11 more
  - `packages/farm-preact/src/server::renderToPipeableStream`, matched on name "pipeable" in renderToPipeableStream; name "stream" in renderToPipeableStream; name "rend" in renderToPipeableStream; +9 more
  - `packages/farm-preact/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +9 more
  - `examples/custom-renderer/leaf/src/server::renderToReadableStream`, matched on name "readable" in renderToReadableStream; name "stream" in renderToReadableStream; name "rend" in renderToReadableStream; +7 more

### Rule 61

A renderer must opt in to islands for Farm.js islands to work with it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "With islands, a server page stays HTML, and only its client components hydrate, each on its own and when it's needed."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Since 0.1.84, that works with any renderer that opts in."
- **Components:** _no linked components_

### Rule 62

Leaf’s synchronous `renderToString()` does not accept async components; use streaming for those components.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Async components run on the server."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Leaf's synchronous `renderToString()` rejects an async component and points the caller to the stream."
- **Components:** _no linked components_

### Rule 63

The `renderer` setting in `farm.config.ts` applies to every page and layout; an app has one renderer.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**One renderer per app.** The `renderer` setting in `farm.config.ts` applies to every page and layout."
- **Components:** _no linked components_

### Rule 64

Farm.js `rsc` mode requires React because it uses React’s Flight protocol.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "**React Server Components require React.** Farm.js’s `rsc` mode uses React’s Flight protocol."
- **Components:** _no linked components_

### Rule 65

A custom element sets `aria-pressed` in the browser after upgrade; the server HTML contains only what was written into it, so write the attribute there to match `default-pressed`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The web component sets `aria-pressed` in the browser, after the upgrade."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "The HTML the server sends, which is what an agent fetching the page reads, only has what you wrote."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "That's why the page writes `aria-pressed="true"` to match `default-pressed`."
- **Components:** _no linked components_

### Rule 66

Since 0.1.81, a `hydrate` value Farm.js cannot read stops the build rather than silently skipping hydration.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "A `hydrate` value Farm.js couldn't read silently skipped hydration."
  - `repository/docs/src/app/blog/bring-your-own-renderer/page.md`: "Since 0.1.81 it stops the build."
- **Components:** _no linked components_

### Rule 67

With `storage: "farmjs"`, Infra stores agent run state.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Hosted run history          | `storage: "farmjs"`              | Farm.js Infra stores run state"
- **Components:** _no linked components_

### Rule 68

With hosted wake-ups, Infra calls the deployment when a run is due, and the app runs the agent code.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Hosted wake-ups             | Runtime key and a deployment URL | Infra calls the app when work is due"
  - `repository/docs/src/app/blog/durable-agents/page.md`: "With hosted wake-ups, Infra calls your deployment when the run is due and your app runs the agent code."
- **Components:** _no linked components_

### Rule 69

When a run reaches `run.interrupt`, its question appears under Agents → Approvals. An organization owner or admin can approve, reject, add a note, or cancel the run.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "When the run reaches `run.interrupt`, the question appears under **Agents → Approvals**."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "An organization owner or admin can approve, reject, add a note, or cancel the run."
- **Components:** _no linked components_

### Rule 70

Infra sends a signed callback to the deployment, and the engine resumes the exact paused run with the answer. A late answer cannot resume a later pause with the same name.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Infra sends a signed callback to your deployment, and the engine resumes that exact pause with this answer."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "A late answer cannot resume a later pause that has the same name."
- **Components:** _no linked components_

### Rule 71

An app can keep runs in Redis and use Infra for approvals by setting `AGENT_UNIT_CLOCK=local`; the app’s timers or a scheduled sweep recover runs and wake sleeping work.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "An app that already stores runs in Redis can keep them there and still use the approval inbox."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Set `AGENT_UNIT_CLOCK=local` with the same runtime key."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Infra then handles approvals only, and your own timers or a scheduled sweep recover runs and wake sleeping work."
- **Components:** _no linked components_

### Rule 72

By default, `agent-unit dev` stores runs on disk and does not contact Infra.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "By default, `agent-unit dev` stores runs on your disk and does not contact Infra."
- **Components:** _no linked components_

### Rule 73

`sendReminder` is the app’s delivery function and uses the key to send once.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "`sendReminder` is your delivery function, and it uses the key to send once."
- **Components:** _no linked components_

### Rule 74

For hosted callbacks, the deployment’s public HTTPS URL must be configured, and callback routes must be reachable through deployment protection and middleware.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "`AGENT_UNIT_URL` is your deployment's public HTTPS URL."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "The engine's base path is added to the callback routes, and they have to get through any deployment protection."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Keep the signed callback endpoints reachable through your middleware."
- **Not in the sources:** The quotes do not explicitly say the deployment URL must be configured.
- **Components:** _no linked components_

### Rule 75

On Node, Bun, and Deno, in-process timers also handle due work; Cloudflare’s Durable Objects runtime uses its own alarms.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "On Node, Bun, and Deno, in-process timers also handle due work, and Cloudflare's Durable Objects runtime uses its own alarms."
- **Components:** _no linked components_

### Rule 76

In the refund example, a signed-in customer can start a refund, and only a reviewer can perform other actions.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/durable-agents/page.md`: "**`authorize`** runs before every agent request."
  - `repository/docs/src/app/blog/durable-agents/page.md`: "Here any signed-in customer can start a refund, and only a reviewer can do anything else."
- **Components:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "agent" in module examples/agent; module "example" in module examples/agent; +1 more

### Rule 77

Callers only see and read skills their principal is authorized to access; unknown skill names fail closed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "Notice how `authorization.skills` mirrors `authorization.tools`: callers only see and read the skills their principal is allowed to access, and unknown skill names fail closed."
- **Components:** _no linked components_

### Rule 78

For public servers, static skills are mirrored at the well-known agent-skills index; authenticated servers keep them behind authorization.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "For public servers (`allowUnauthenticated: true`), Farm.js also mirrors static skills at `/.well-known/agent-skills/index.json` automatically; authenticated servers keep them behind `authorize`."
- **Components:** _no linked components_

### Rule 79

The server and Farm.js MCP client fail closed when a skill digest does not match.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "Both the server and `farm mcp` fail closed on any digest mismatch."
- **Components:** _no linked components_

### Rule 80

MCPFS checks opened skill files against the digest and byte size from skills/list. Skills served by loader functions are listed as "dynamic" and are read without verification.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "`mcpfs` checks each skill file it opens against the digest and byte size `skills/list` gives for it; a skill served by a loader function is listed as `"dynamic"` and read unverified."
- **Components:**
  - `packages/farm-mcp/src/skills-and-mcpfs.test::packages/farm-mcp/src/skills-and-mcpfs.test.ts`, matched on name "mcpf" in packages/farm-mcp/src/skills-and-mcpfs.test.ts; name "skill" in packages/farm-mcp/src/skills-and-mcpfs.test.ts; module "digest" in module packages/farm-mcp; +5 more

### Rule 81

The bearer-token option stores the environment-variable name in profiles.json, not the secret itself.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "**No tokens on disk:** `--bearer-token-env MY_TOKEN` stores only the environment variable name in `profiles.json`, never the secret itself."
- **Components:** _no linked components_

### Rule 82

Mount validates tool, prompt, and skill path segments against traversal before writing; unmount refuses to delete directories without a valid marker created by mount.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "**Path containment:** `farm mcp mount` validates every tool, prompt, and skill path segment against path traversal before writing a single byte, and `farm mcp unmount` refuses to delete any directory lacking a valid `.mcpfs.json` marker created by `farm mcp mount`."
- **Components:**
  - `packages/farm-cli/src/mcp/mount::unmountFarmMcpDirectory`, matched on name "unmount" in unmountFarmMcpDirectory; name "directory" in unmountFarmMcpDirectory; path "mount" in packages/farm-cli/src/mcp/mount; +11 more
  - `packages/farm-cli/src/mcp/mount::runNativeMcpfsMount`, matched on name "mcpf" in runNativeMcpfsMount; name "mount" in runNativeMcpfsMount; module "skill" in module packages/farm-cli; +11 more

### Rule 83

After a tool executes, farm mcp call clears cached resource reads for that profile so subsequent reads do not return pre-mutation data.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "`farm mcp read` serves repeated reads from local disk within that window, and `farm mcp call` clears cached resource reads for the profile right after any tool executes so subsequent reads never return pre-mutation data."
- **Components:** _no linked components_

### Rule 84

Endpoint tools treat GET and HEAD as read-only, DELETE as destructive, and POST, PUT, and PATCH as mutating.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/mcpfs-and-farm-mcp/page.md`: "`createEndpoint()` & `createRouteFactory()`   | Tools reusing route validation, middleware, and handler                                                                                     | `GET`/`HEAD` read-only; `DELETE` destructive; `POST`/`PUT`/`PATCH` mutating"
- **Components:**
  - `packages/farm/src/api/endpoint::PUT`, matched on name "put" in PUT; path "endpoint" in packages/farm/src/api/endpoint

### Rule 85

Routes work on the web; the web page is the fallback when native rendering is unavailable.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "Web is the floor: every route works there, and it is what everything below falls back to."
  - `repository/docs/src/app/blog/native-internals/page.md`: "So Farm.js checks three times, at three different moments, and any doubt sends the route to its web page."
  - `repository/docs/src/app/blog/native-internals/page.md`: "That fallback is the **web twin**: the same `page.tsx`, in a WebView."
  - `repository/docs/src/app/blog/native-internals/page.md`: "Every other path ends at the web page, which already works."
- **Components:** _no linked components_

### Rule 86

A route marked as requiring native rendering fails the build with blockers rather than silently falling back.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "When you need a screen to be native, `export const mobile = { native: true }` turns the hope into a requirement."
  - `repository/docs/src/app/blog/native-internals/page.md`: "The build then fails with the blockers instead of quietly falling back."
- **Components:** _no linked components_

### Rule 87

If a request’s output contains unsupported content, or does not produce a renderable tree, show the web screen for that visit.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "Anything it cannot express goes into `unsupported`:"
  - `repository/docs/src/app/blog/native-internals/page.md`: "A non-empty `unsupported` means the shell shows the web screen for that visit, and so does any answer that is not a tree: a failed request, or a redirect to a sign-in page."
  - `repository/docs/src/app/blog/native-internals/page.md`: "The bailout happens per request, so one odd record shows that record on the web without demoting the route for everyone."
- **Not in the sources:** The quotes do not say that a tree that exists but is not renderable triggers the web screen.
- **Components:** _no linked components_

### Rule 88

If a React Native runtime fails to start, its bundle is missing, or a screen errors while loading or rendering, show that route’s page in a WebView and log why.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/native-internals/page.md`: "If the runtime fails to start, the bundle is missing, or a screen throws while loading or rendering, the navigator shows the route's `page.tsx` in a WebView instead and logs why."
- **Components:** _no linked components_

### Rule 89

OpenShip identifies a Farm.js app using both a root Farm.js config file and @farm.js/core or @farm.js/cli in dependencies or devDependencies.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "OpenShip needs both signals:"
  - `repository/docs/src/app/blog/openship/page.md`: "**A config file** at the app root: `farm.config.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs`, or `.cjs`."
  - `repository/docs/src/app/blog/openship/page.md`: "**A Farm.js package** in `dependencies` or `devDependencies`: `@farm.js/core` or `@farm.js/cli`."
- **Components:** _no linked components_

### Rule 90

The app's own build and start scripts take precedence over OpenShip's defaults.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "Your own `build` and `start` scripts still take precedence."
- **Components:** _no linked components_

### Rule 91

openship.json is optional with the default output directory; use it to specify a moved output directory.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "`openship.json` is optional."
  - `repository/docs/src/app/blog/openship/page.md`: "Add it only when you move the output directory."
  - `repository/docs/src/app/blog/openship/page.md`: "When you keep the defaults, you don't need the file at all."
  - `repository/docs/src/app/blog/openship/page.md`: "If `farm.config.ts` moves the output, tell OpenShip where it went:"
- **Components:** _no linked components_

### Rule 92

The default Farm.js output is .farm/.output, started with node .farm/.output/server/index.mjs on port 3000, or the host-provided PORT.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "Output | `.farm/.output`"
  - `repository/docs/src/app/blog/openship/page.md`: "Start  | `node .farm/.output/server/index.mjs`"
  - `repository/docs/src/app/blog/openship/page.md`: "Port   | `3000`, or `PORT` when the host sets it"
- **Components:** _no linked components_

### Rule 93

Runtime secrets are set in OpenShip, not in the repository; Farm.js reads them from the host environment at server startup.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "Set runtime secrets in OpenShip, not in the repo."
  - `repository/docs/src/app/blog/openship/page.md`: "Farm.js reads them from the host environment when the server starts."
- **Components:** _no linked components_

### Rule 94

Farm.js builds require @farm.js/cli, so devDependencies must remain installed during the build.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/openship/page.md`: "**A production-only install.** `farm build` needs `@farm.js/cli`, a devDependency."
  - `repository/docs/src/app/blog/openship/page.md`: "Keep devDependencies installed for the build."
- **Components:** _no linked components_

### Rule 95

Rust and Go API routes require the experimental Polyroute plugin to be installed and opted into.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "**Farm.js now serves `route.rs` and `route.go` next to `route.ts`, through the experimental Polyroute plugin.** You write the handler in Rust or Go, put it where a TypeScript route would go, and Farm.js routes requests to it with the same URL rules and middleware."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "The feature is opt-in, the API can still change, and the verified surface is small."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "Install the Farm.js beta and Polyroute."
- **Components:** _no linked components_

### Rule 96

The build machine needs the toolchain for each language used; the machine running the build needs only Node.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "The machine that builds the app needs a toolchain for each language you use."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "The machine that runs the build needs only Node."
- **Components:** _no linked components_

### Rule 97

The documented tested deployment is the Node server with Polyroute's default V8 runtime; other deploy targets are not yet verified.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "**Tested on the Node server.** We test `farm build --preset node-server` with Polyroute's default V8 runtime."
  - `repository/docs/src/app/blog/rust-and-go-routes/page.md`: "The Rust route also ran on a Vercel preview for the numbers above, but other deploy targets aren't verified yet."
- **Components:**
  - `tests/e2e-server-components/contract.spec::runtimeRan`, matched on name "ran" in runtimeRan; name "runtime" in runtimeRan; module "vercel" in module tests/e2e-server-components; +4 more

### Rule 98

A function is not exposed as an MCP tool unless it is listed in `mcp.tools`, and tools are not reachable without `authorize`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "A function with an `mcp` option that isn't in `mcp.tools` stays a plain server function, and nothing in `mcp.tools` is reachable without `authorize`."
- **Components:** _no linked components_

### Rule 99

The tools returned by `authorize` determine which tools a caller may use; descriptive hints do not grant permission.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Hints describe, they don't permit.** `readOnlyHint` tells a client what to expect and stops nothing."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "Permissions are the `tools` list that `authorize` returns."
- **Components:** _no linked components_

### Rule 100

When `authorize` returns `false`, the request receives a 401 response with `WWW-Authenticate: Bearer`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**No token, no tools.** When `authorize` returns `false`, the request gets a 401 with `WWW-Authenticate: Bearer`."
- **Components:** _no linked components_

### Rule 101

A read-only token sees only the tools authorized for it; attempting to call a hidden tool returns the same not-found response as an unknown tool.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Hidden tools look like missing tools.** The read-only token above sees only `open_tickets`."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "When it calls `open_ticket` anyway, it gets `Tool open_ticket not found`, the same answer as `Tool delete_everything not found`."
- **Not in the sources:** The quotes describe one read-only token and do not establish this rule for read-only tokens generally.
- **Components:** _no linked components_

### Rule 102

A JSON-RPC batch containing more than 25 messages is rejected before authorization, and arguments with more than 10,000 array elements or object members are rejected before the function runs.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Oversized requests stop early.** A JSON-RPC batch of more than 25 messages gets a 400 before `authorize` runs, so one request can't multiply your session checks."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "Arguments with more than 10,000 array elements or object members are refused before the function runs."
- **Components:** _no linked components_

### Rule 103

Invalid input, such as an incorrectly formatted email, is refused before the function handler runs.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Bad input.** An `email` of `"not-an-email"` is refused before the handler runs, with a message about the agent's own arguments, ending in `String does not match format "email"`."
- **Not in the sources:** The quotes establish this for a malformed email, not for invalid input generally.
- **Components:** _no linked components_

### Rule 104

Declared tool errors return the declared code, status, public message, and data; unexpected errors are sanitized for the caller and retained in the server log.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**A declared error.** A second ticket for the same email hits `error("ALREADY_OPEN", ...)`."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "The agent gets the code, the status, the public message, and the data you declared, marked as a tool error:"
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "**Anything else.** I made the database insert throw the same connection error as before."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "That is the sanitized message a browser gets too."
  - `repository/docs/src/app/blog/server-functions-as-mcp-tools/page.md`: "The real error went to the server log, where you can read it and the model can't:"
- **Components:**
  - `packages/farm-mcp/src/index::unexpectedToolError`, matched on name "unexpect" in unexpectedToolError; name "error" in unexpectedToolError; description "message" in its description; +5 more

### Rule 105

Agents may look up orders and start runs; only people may approve or cancel runs.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "Agents may look orders up and start runs."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "Only people may approve or cancel them."
- **Components:** _no linked components_

### Rule 106

An agent cannot approve its own run; a person with a session can approve it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The agent then tried to approve its own run with `POST /api/agent/runs/:id/resume`:"
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "Maya sent the same request with her session cookie and got a `202`."
- **Not in the sources:** The quotes do not state that the agent's approval attempt was denied or that an agent cannot approve its own run.
- **Components:** _no linked components_

### Rule 107

A signed-out browser cannot use protected refund or agent-list actions.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "A signed-out browser clicking the same button got `Server function failed`, the sanitized message, and the reason went to the server log:"
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "A signed-out browser got `AgentClientError: Unauthorized.` from `agents.list`."
- **Not in the sources:** The quotes do not identify the button as a refund action or establish that signed-out browsers cannot use protected refund actions generally.
- **Components:** _no linked components_

### Rule 108

When an approval is configured with a timeout and receives no answer, the run finishes with refunded=false and does not run the refund function.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "Give the interrupt a `timeout` and decide what no answer means:"
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "The run showed `interrupted` with `interrupt.expiresAt` set, then finished three seconds later with `{"refunded":false}`."
  - `repository/docs/src/app/blog/ship-your-agent-with-your-website/page.md`: "`refundOrder` never ran."
- **Components:**
  - `examples/agent/src/agents/refund::examples/agent/src/agents/refund.ts`, matched on name "refund" in examples/agent/src/agents/refund.ts; module "approval" in module examples/agent; module "interrupt" in module examples/agent; +1 more

### Rule 109

A route receives the first tier that nothing rules out: static, mappable content with no device JavaScript can be native; hooks or handlers lead to React Native; a hard blocker leaves the route on web.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Every route gets a **tier** — the first one nothing rules out:"
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Ruled out by hooks, event handlers, `"use client"` modules, and anything the analyzer can't map."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "This is the tier for pages that need interactivity — state, handlers — but still map to native."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "A page with only static, mappable content and no device JavaScript reaches **native**; add a hook or a handler and it is **react-native**; hit a hard blocker and it stays **web**."
- **Components:** _no linked components_

### Rule 110

Every route has a web screen as a fallback.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "The fallback, and the floor: every route works here."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Every route keeps its `page.tsx`, which stays the web version and the fallback, so adopting native is reversible and never leaves a screen with nothing to show."
- **Components:** _no linked components_

### Rule 111

If a developer asks for a specific screen to be native and it cannot meet the requirements, the build fails with the blockers.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Want a specific screen native?"
  - `repository/docs/src/app/blog/web-to-native/page.md`: "Ask for it, and the build fails with the exact blockers if it can't:"
- **Components:** _no linked components_

### Rule 112

The reserved native device-capability channel has no plugins yet, so those calls return `native_unavailable`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/web-to-native/page.md`: "The bridge also reserves a `native.<name>` channel for **device capabilities** — the camera, SMS, contacts."
  - `repository/docs/src/app/blog/web-to-native/page.md`: "It ships no plugins yet, so those calls return `native_unavailable` today."
- **Components:**
  - `packages/farm-mobile/src/android/web-modules::createModule`, matched on name "native_unavailable" in the code of packages/farm-mobile/src/android/web-modules.ts
  - `packages/farm-mobile/src/ios/web-modules::createModule`, matched on name "native_unavailable" in the code of packages/farm-mobile/src/ios/web-modules.ts

### Rule 113

People, agents, and native screens use the same functions and pass the same authentication check.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "People, agents, and native screens call the same functions, pass the same auth check, and ship in the same build.**"
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 114

A server function given an `mcp` name is available as an MCP tool.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "**Your agent ships with your app.** An agent is a file in `src/agents`, and a server function with an `mcp` name is also an MCP tool."
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "Give a server function an `mcp` name and it's a tool too:"
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 115

A `page.md` beside a `page.tsx` supplies the Markdown response for agents while browsers keep the React page.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/blog/why-farmjs/page.md`: "A `page.md` beside a `page.tsx` overrides what agents get, while browsers keep the React page."
- **Components:**
  - `docs/src/app/agents/page::AgentsPage`, matched on named by the model while reading the business documents

### Rule 116

Do not report a vulnerability in a public issue; email the team with the affected package and version, what an attacker can do, and reproduction steps.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/src/app/contact/page.md`: "Do not open a public issue for a vulnerability."
  - `repository/docs/src/app/contact/page.md`: "Email [contact@farming-labs.dev](mailto:contact@farming-labs.dev) with the affected package and version, what an attacker can do, and the steps to reproduce it, and we will reply there and coordinate the fix and release with you."
- **Not in the sources:** The quotes do not say that the email goes to the team.
- **Components:** _no linked components_

### Rule 117

`after()` callbacks do not add to response time and start after the response finishes; for streamed responses, they wait until the body is sent or the stream closes.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "`after()` does not add its callback to the page's response time."
  - `repository/docs/src/app/docs/after/page.md`: "Farm.js waits for a streamed response body to finish before starting the callback."
  - `repository/docs/src/app/docs/after/page.md`: "Callbacks start after the response finishes."
  - `repository/docs/src/app/docs/after/page.md`: "For streaming responses, that means after the complete body is sent or the stream closes."
- **Components:** _no linked components_

### Rule 118

`after()` callbacks also wait for request handlers to return or throw. If the client disconnects while a handler is still running, the queue stays open for later `after()` calls from that handler.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "Callbacks also wait for the request's handlers to return or throw."
  - `repository/docs/src/app/docs/after/page.md`: "If the client disconnects while a handler is still running, Farm.js keeps the queue open, so an `after()` call the handler makes after the disconnect is still queued and runs."
- **Components:**
  - `packages/farm/src/__tests__/production-lifecycle.test::disconnectDuringHandler`, matched on name "disconnect" in disconnectDuringHandler; name "handl" in disconnectDuringHandler

### Rule 119

Callbacks run one at a time in registration order. A callback may enqueue another callback, which joins the end of the queue; calling `after()` after the queue has finished throws.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "Callbacks run one at a time in registration order."
  - `repository/docs/src/app/docs/after/page.md`: "A callback may call `after()` again."
  - `repository/docs/src/app/docs/after/page.md`: "The nested callback joins the end of the current queue."
  - `repository/docs/src/app/docs/after/page.md`: "Once the queue has finished, `after()` throws."
- **Components:** _no linked components_

### Rule 120

A callback error is logged, does not change the response, and does not stop later callbacks from running.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "A callback error is logged, does not change the response, and does not prevent later callbacks from running."
- **Components:** _no linked components_

### Rule 121

Request-local async context active when a callback is registered is preserved for that callback.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "Request-local async context active at registration is preserved for the callback."
- **Components:** _no linked components_

### Rule 122

Calling `after()` outside an active server request throws a runtime error.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "Calling `after()` outside an active server request throws a clear runtime error."
- **Components:** _no linked components_

### Rule 123

On serverless adapters, Farm.js registers the queue with the provider's `waitUntil` lifecycle; on Node, it uses response `finish` and `close` events.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "On serverless adapters, Farm.js registers the queue with the provider's `waitUntil` lifecycle."
  - `repository/docs/src/app/docs/after/page.md`: "On a Node server, Farm.js uses the response `finish` and `close` events, and a client disconnect counts as `close`."
- **Components:**
  - `packages/farm/src/after::registerResponseFinishedHook`, matched on name "finish" in registerResponseFinishedHook; name "regist" in registerResponseFinishedHook; name "response" in registerResponseFinishedHook

### Rule 124

`after()` does not provide durable storage, retries, or exactly-once delivery. Use the Jobs Integration for durable retries, long-running work, queues, visibility, or recovery.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/src/app/docs/after/page.md`: "A deployment runtime may stop unexpectedly, and `after()` does not add durable storage, retries, or exactly-once delivery."
  - `repository/docs/src/app/docs/after/page.md`: "Use the [Jobs Integration](/docs/integrations/jobs) for durable retries, long-running work, queues, visibility, or recovery."
- **Components:** _no linked components_

### Rule 125

The progress bar covers client navigations only; it does not change initial-page-load behavior.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "The bar only covers client navigations."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "The initial page load keeps its own loading behavior; the plugin does not touch it."
- **Components:** _no linked components_

### Rule 126

A navigation that completes before `delayMs` does not show the bar. A failed navigation flashes it red before it hides.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation that renders before `delayMs` never shows the bar at all."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation that fails flashes the bar red and then hides it."
- **Components:** _no linked components_

### Rule 127

A second navigation started while one is in flight keeps the bar visible and restarts it from the beginning. A canceled navigation without a replacement completes and hides the bar.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A second navigation started while the first is still in flight keeps the bar up and restarts it from the beginning."
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "A navigation canceled without a new one, such as by a hash link or a link to the current page, completes the bar and hides it."
- **Components:** _no linked components_

### Rule 128

Configure navigation progress with one `progress()` instance per app.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/versions/0.1/plugins/progress/page.md`: "Configure navigation progress in one `progress()` instance per app."
- **Components:** _no linked components_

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
