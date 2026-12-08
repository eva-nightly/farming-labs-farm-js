# Architecture

Farm.js is a monorepo centered on a full-stack framework core, with a Vite/Nitro build and runtime pipeline, renderer adapters, and a broad ecosystem of integrations and plugins. The repository also contains a CLI and scaffolding tools, documentation and example applications, extensive unit and end-to-end tests, and performance benchmarks covering framework behavior and competing implementation strategies. Agent-facing capabilities—including MCP, WebMCP, AI chat, and documentation discovery—span the core, plugins, integrations, docs, and examples.

## Modules

| module | summary | AI |
| --- | --- | --- |
| `(root)` | Repository-wide release configuration, shared Vitest defaults, and Playwright suites for framework, renderer, and deployment scenarios. | — |
| `benchmarks` | Independent benchmark harnesses measure app and build scale, routing and rendering hot paths, hydration, payloads, compiler performance, and agent readiness. | — |
| `docs` | Farm.js documentation and marketing site, with content, API, telemetry, storage, and deployment configuration; publishes agent-discovery and WebMCP surfaces. | [AI] |
| `docs/src` | Documentation site UI, pages, API routes, shared utilities, agent-readiness checker, telemetry flows, and browser-based documentation search tools. | [AI] |
| `examples` | Reference applications demonstrate Farm.js routing, rendering modes, APIs, deployment, mobile, authentication, billing, jobs, CMS, and AI integrations. | — |
| `packages/farm` | Framework foundation: configuration, routing, rendering, server and client runtimes, APIs, caching, storage, middleware, deployment, schemas, and agent discovery. | [AI] |
| `packages/farmjs-plugin` | Vite and Nitro plugins, especially the RSC pipeline, that discover routes and generate server, SSR, and client entrypoints. | — |
| `packages/farm-cli` | Developer CLI for development, builds, deployment, diagnostics, migrations, scaffolding, mobile workflows, previews, and MCP tools. | [AI] |
| `packages/create-farm-app` | Interactive and flag-driven scaffolding CLI for new Farm.js projects, templates, renderers, and integrations. | — |
| `packages/farm-integrations` | Consolidated exports for first-party authentication, billing, email, jobs, CMS, API-key, and AI integrations. | — |
| `packages/farm-integration-utils` | Shared integration-authoring utilities for typed clients, routes, cookies, URLs, webhooks, configuration, and safe redirects. | — |
| `packages/farm-renderers` | Renderer adapters for React, Preact, Solid, Vue, and Svelte provide renderer-specific SSR, hydration, bindings, and Vite setup. | — |
| `packages/farm-plugins` | Optional framework plugins add capabilities such as PWA, search, health checks, DevTools, hints, WebMCP, scripts, and transitions. | — |
| `packages/farm-mobile` | Generates and manages native mobile shells, platform bindings, autolinking, and build/run workflows. | [AI] |
| `packages/farm-native` | React Native runtime and build integration, including native routing, session handling, bridges, and portable UI elements. | — |
| `packages/farm-react` | React renderer and optional ahead-of-time compiler for fine-grained DOM updates, keyed collections, and React-compatible fallbacks. | — |
| `packages/farm-mcp` | MCP server plugin exposing endpoints, functions, tools, resources, prompts, and skills with validation and authorization. | [AI] |
| `packages/farm-ai` | Secure AI chat route helpers with authorization, origin checks, prompt protections, file URL validation, and streaming. | [AI] |
| `packages/farm-agent` | Integrates durable agent runtimes into Farm.js routes and production builds. | [AI] |
| `scripts` | Repository automation for releases, package checks, builds, renderer tests, and isolated packed-package smoke tests. | [AI] |
| `tests` | Unit, integration, deployment-runtime, and Playwright end-to-end suites validate framework behavior across rendering modes and platforms. | — |
| `playground` | Small Vite-based environment for exploring Farm.js configuration and framework behavior. | — |

## Module dependencies

```mermaid
graph LR
  m5["packages/farm"] --> m6["packages/farmjs-plugin"]
  m6["packages/farmjs-plugin"] --> m5["packages/farm"]
  m11["packages/farm-renderers"] --> m5["packages/farm"]
  m15["packages/farm-react"] --> m11["packages/farm-renderers"]
  m9["packages/farm-integrations"] --> m10["packages/farm-integration-utils"]
  m9["packages/farm-integrations"] --> m5["packages/farm"]
  m16["packages/farm-mcp"] --> m5["packages/farm"]
  m17["packages/farm-ai"] --> m5["packages/farm"]
  m18["packages/farm-agent"] --> m5["packages/farm"]
  m7["packages/farm-cli"] --> m5["packages/farm"]
  m8["packages/create-farm-app"] --> m7["packages/farm-cli"]
  m13["packages/farm-mobile"] --> m14["packages/farm-native"]
  m2["docs"] --> m5["packages/farm"]
  m3["docs/src"] --> m2["docs"]
  m4["examples"] --> m5["packages/farm"]
  m4["examples"] --> m9["packages/farm-integrations"]
  m1["benchmarks"] --> m5["packages/farm"]
  m20["tests"] --> m5["packages/farm"]
  m0["(root)"] --> m20["tests"]
  m0["(root)"] --> m1["benchmarks"]
  m19["scripts"] --> m7["packages/farm-cli"]
```

_`[AI]` marks modules with AI/LLM touchpoints (prompt files, model API calls, agent logic)._

_Written from shortened summaries: 1 module(s) had more than one model call holds, so at most 200 entries of each of their lists were read, chosen evenly. Each module's own document has every entry._
