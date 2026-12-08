# Guidelines

Conventions backed by **≥2** real, verbatim code examples. Anything with fewer is omitted below.

## Define Playwright suite configuration through the shared Playwright defineConfig entry point.

- `playwright.config.ts`:

  ```
  export default defineConfig({
  ```

- `playwright.devtools.config.ts`:

  ```
  export default defineConfig({
  ```

- `playwright.i18n.config.ts`:

  ```
  export default defineConfig({
  ```

- `playwright.renderer-plugins.config.ts`:

  ```
  export default defineConfig({
  ```

- `playwright.rsc.config.ts`:

  ```
  export default defineConfig({
  ```

## Allow test-server ports to be overridden through environment variables, with a local default for each suite.

- `playwright.custom-renderer.config.ts`:

  ```
  const port = process.env.FARM_CUSTOM_RENDERER_E2E_PORT || (server === "dev" ? "4183" : "4185");
  ```

- `playwright.isolated-hydration.config.ts`:

  ```
  const port = process.env.FARM_ISOLATED_E2E_PORT || "4179";
  ```

- `playwright.production-sites.config.ts`:

  ```
  const docsPort = process.env.FARM_DOCS_PRODUCTION_E2E_PORT || "4276";
  ```

- `playwright.production-sites.config.ts`:

  ```
  const demoPort = process.env.FARM_SSR_SSG_PRODUCTION_E2E_PORT || "4277";
  ```

- `playwright.production.config.ts`:

  ```
  const port = process.env.FARM_PRODUCTION_E2E_PORT || "4175";
  ```

## Resolve benchmark repository paths relative to the script module URL rather than relying on the caller's working directory.

- `benchmarks/app-scale/run.mjs`:

  ```
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  ```

- `benchmarks/build-scale/run.mjs`:

  ```
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  ```

- `benchmarks/client-chunking/run.mjs`:

  ```
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  ```

## Use Node's parseArgs utility to define structured CLI options in benchmark runners.

- `benchmarks/app-scale/run.mjs`:

  ```
  const { values: args } = parseArgs({
  ```

- `benchmarks/build-scale/run.mjs`:

  ```
  const { values: args } = parseArgs({
  ```
