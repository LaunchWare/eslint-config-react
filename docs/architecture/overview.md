# Architecture

One TypeScript module that assembles third-party ESLint configs and LaunchWare's own rules into a single flat config array, built with Rollup and published to npm.

Current state only. Rationale lives in [decisions](../decisions/); planned work lives in [changes](../changes/).

## Context

- **Consuming projects** load the package in their ESLint config file. ESLint 9 runs the result.
- **npm** hosts the package as `@launchware/eslint-config-react`.
- **GitHub Actions** tests, builds and publishes it.

## Components

### Configuration (`src/index.ts`)

`getConfiguration` builds the array in this order. Later entries win.

1. ESLint's recommended rules, from `@eslint/js`.
2. Node's globals, for `.js`, `.mjs` and `.cjs` files.
3. The recommended config of `eslint-plugin-import-x`, and settings that give it a TypeScript parser and resolver. The resolver finds path aliases in the TypeScript config files named by `project`. The same entry turns off the import rules that TypeScript makes redundant, in JavaScript files too.
4. The recommended and `jsx-runtime` configs of `eslint-plugin-react`, with the React version detected from the project, and the recommended config of `eslint-plugin-jsx-a11y`.
5. The two long-standing `eslint-plugin-react-hooks` rules, as errors.
6. The `eslint-plugin-react-refresh` rule, as an error.
7. One entry named `@launchware/eslint-config-react/typescript`, for the same files as the next. It holds typescript-eslint's recommended rules and parser.
8. One entry named `@launchware/eslint-config-react/react`, limited to `**/*.{ts,tsx}`. It holds the house rules and browser globals.

JavaScript files are parsed by ESLint's default parser, Espree.

### Build (`rollup.config.mjs`)

`pnpm build` compiles the module twice, with source maps: an ES module in `dist/esm/index.js` and a CommonJS file in `dist/cjs/index.cjs`. The `.cjs` extension matters: the package sets `"type": "module"`, so Node would read a `.js` file as an ES module. Dependencies stay as imports and are not bundled. Type declarations are not produced.

### Release (`.github/workflows/release.yml`)

Started by hand, on `main`. On any other branch, both jobs are skipped. It has two jobs:

1. **Test and Pack** installs dependencies, builds, runs the tests, packs the package and runs the install check. It also takes the release notes from the section of `CHANGELOG.md` for the version in `package.json`, and fails if there is none.
2. **Publish** runs only if the first job passes. It publishes the packed file to npm and creates a GitHub release named after the version.

Only the second job has permission to publish, and it installs no dependencies. The file is packed before the install check, which runs package versions that the lockfile does not pin.

npm accepts the package through [trusted publishing](../decisions/20261222-npm-trusted-publishing.md): its settings for the package name this repository and `release.yml` and allow `npm publish`, and no npm token is stored. The `repository` field in `package.json` has to match the repository.

### Tests (`tests/`)

`pnpm test` builds the package and then runs Vitest. `tests/fixtures/` is a small project with its own ESLint config file, which loads the package by name, so the tests check the built package and not the source. Node resolves that name through the `exports` field, with no link or dependency on itself. Each test runs ESLint on fixture files and checks which rules it reports. A test fails if the configuration has no setting for the rule it names. The tests run on every pull request (`.github/workflows/test.yml`) and before a release is published.

`pnpm test:install` is the install check. It packs the package and installs the result in four temporary projects: with npm and with pnpm, each at both ends of the supported ESLint and TypeScript versions. An unmet or missing peer dependency fails it. It then lints each project. It needs the npm registry, so `pnpm test` leaves it out. On pull requests it runs on the oldest supported Node version.

## Contracts

- **Function:** `getConfiguration({ tsconfigRootDir, project })` returns `{ meta: { name, version }, configs: { recommended } }`. Behavior is in the [capability spec](../product/capabilities/react-lint-configuration.md).
- **Entry points:** the `exports` field in `package.json` maps `import` to the ES module and `require` to the CommonJS file. Both give the same `getConfiguration`.
- **Peer dependencies:** consumers provide ESLint and TypeScript, and nothing else. `package.json` holds the supported ranges, and the Node versions in `engines`. The plugins, `typescript-eslint` and the import resolver are regular dependencies.

## Invariants

No tool enforces these.

- The LaunchWare entry comes last in the array, so house rules win over the base ruleset.
- `meta.version` in `src/index.ts` matches the version in `package.json`. Both are edited by hand.
