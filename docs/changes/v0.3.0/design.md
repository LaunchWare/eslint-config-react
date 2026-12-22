# Design: Current tooling and native flat config

> Change: `v0.3.0`. PRD: [prd.md](prd.md). Spec changes: [spec-changes.md](spec-changes.md).

## Durable Decisions

- **Base ruleset:** [each plugin's own flat config](../../decisions/20261221-plugin-flat-configs-as-base.md) replaces Airbnb and `FlatCompat`.
- **Dependencies:** [the plugins are regular dependencies](../../decisions/20261221-plugins-as-regular-dependencies.md). `eslint` ^9.7 and `typescript` >=5.6 <6.1 are the only peers. `typescript-eslint` is at ^8.56.
- **No dependency on `eslint-config-node`:** [this package uses the plugins directly](../../decisions/20261221-no-dependency-on-eslint-config-node.md).
- **Options:** `getConfiguration({ tsconfigRootDir, project })`. `tsconfigRootDirectory` is renamed to match `eslint-config-node` and typescript-eslint. `allowDefaultProject` is removed.
- **No project service:** only rules that need type information use it, and [there are none](../../decisions/20250522-type-checking-left-to-typescript.md). The two remaining options tell the import resolver where to find path aliases. `tsconfigRootDir` also goes to the TypeScript parser, which otherwise stops when one process, such as an editor, lints several packages whose config files use `typescript-eslint`. This departs from issue 1, which asks for the same options as `eslint-config-node`.
- **React Hooks and React Refresh:** only `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps` and `react-refresh/only-export-components`, all as errors. The Hooks plugin's recommended preset also includes React Compiler rules, which this change leaves out.
- **typescript-eslint's rules:** its recommended rules are limited to `.ts` and `.tsx` files. Its own entries have no such limit, and one of them also matches `.mts` and `.cts` files, which would make ESLint lint them.
- **Import plugin:** `eslint-plugin-import-x` with the TypeScript resolver. Rule names change from `import/` to `import-x/`. The parser and resolver are passed to it as objects, because pnpm projects cannot look them up by name.
- **Missing exports are left to TypeScript:** `import-x/named` and `import-x/default` are off in every file. The default rule rejects `import React from "react"` when the root `tsconfig.json` does not set `esModuleInterop`, as in a new Vite project. JavaScript files are treated the same, for consistency, so a missing export there is not reported unless the project checks its JavaScript with TypeScript.
- **A missing TypeScript config file is an error:** `getConfiguration` throws when a path in `project` does not exist. The resolver would otherwise use the `tsconfig.json` in the working directory. A glob that matches nothing is not checked.
- **`eslint-config-prettier` is dropped:** nothing uses it, and the new base has no formatting rules for it to turn off. This departs from issue 1, which lists it as a peer.
- **Node versions:** `>=22.12.0`, declared in `engines`. Node 20 reached its end of life in April 2026, and Vitest 5, which runs the tests, does not support it. `eslint-plugin-react-refresh` 0.5 is only an ES module, and Node 22 before 22.12 cannot `require` one.
- **Test seam:** the built package, loaded by its own name. Tests run ESLint on fixture files with the array `getConfiguration` returns, and check what it reports. The runner is Vitest.
- **Continuous integration:** a new workflow runs the tests on every pull request, and the release workflow runs them before it publishes. An install check uses the packed package with npm and pnpm, at both ends of the supported versions.

## Target Design

The array `getConfiguration` returns, in order. Later entries win.

1. `@eslint/js` recommended.
2. Node's globals, for `.js`, `.mjs` and `.cjs` files.
3. `eslint-plugin-import-x` recommended, with its TypeScript settings and resolver.
4. `eslint-plugin-react` recommended and `jsx-runtime`, `eslint-plugin-jsx-a11y` recommended, the two `eslint-plugin-react-hooks` rules, and the `eslint-plugin-react-refresh` rule. The React version is set to `detect`, or `eslint-plugin-react` prints a warning.
5. typescript-eslint recommended, with its parser, for `**/*.{ts,tsx}`.
6. The LaunchWare entry, with the house rules and browser globals, for `**/*.{ts,tsx}`.

How this differs from the [architecture overview](../../architecture/overview.md) today:

- **Configuration:** `@eslint/eslintrc`, `eslint-config-airbnb` and `eslint-plugin-import` are gone. TypeScript files are parsed by typescript-eslint, not Espree, and are matched everywhere, not only under `src/`.
- **Build:** Node treats the CommonJS output as CommonJS, so `require` works.
- **Contracts:** the function's options change, and the peer dependencies shrink to two.

## Stories

Each story blocks the next, because nearly all of them edit the configuration or `package.json`.

### Chore: Fixture tests for the current rules

**Blocked by:** none.

**Why:** later stories replace most of the configuration, and nothing today shows what a change affects.

#### Acceptance Criteria

- [x] Tests cover import order, the relaxed rules, accessibility and JSX file names, as they behave today
- [x] The tests check the built package, loaded by its own name
- [x] The tests run on every pull request, and a failing test stops a release

**Spec changes applied:** Relaxed rules (MODIFIED), Import order (MODIFIED). Both describe what the rules already do.

**Tracker item:** [Issue 3](https://github.com/LaunchWare/eslint-config-react/issues/3)

### User story: Enforce React rules without Airbnb

**Blocked by:** Fixture tests for the current rules.

**As a** project developer\
**I want to** get React, accessibility and Hooks rules from maintained plugins\
**So that** the rules support current React and do not fight my formatter

Import rules move to the `import-x/` prefix here. Files that use TypeScript syntax still cannot be parsed until the next story.

#### Acceptance Criteria

- [x] A Hook called inside a condition is an error
- [x] A missing effect dependency is an error
- [x] No React Compiler rule is enabled
- [x] A file that exports a component and a helper function is an error
- [x] An image without alternative text is still reported
- [x] The house rules behave as they did before
- [x] No formatting rule, such as quote style or indentation, is reported
- [x] A build script can use `process` and `console`
- [x] The package no longer uses Airbnb's config

**Spec changes applied:** Base ruleset (MODIFIED), React Hooks (ADDED), React Refresh (ADDED), Globals in JavaScript files (ADDED).

**Tracker item:** [Issue 4](https://github.com/LaunchWare/eslint-config-react/issues/4)

### User story: Lint TypeScript files

**Blocked by:** Enforce React rules without Airbnb.

**As a** project developer\
**I want to** lint `.ts` and `.tsx` files that use TypeScript syntax, wherever they are\
**So that** the shared rules work on the code I write, and no package is skipped without my noticing

#### Acceptance Criteria

- [x] Type declarations, annotations and generics are accepted in `.ts` and `.tsx` files
- [x] Global types and function overloads are not reported
- [x] An explicit `any` is reported in a TypeScript file, and `require` is not reported in a `.cjs` file
- [x] An unused variable is reported once, and a type used only in a signature is not reported
- [x] An import through a `tsconfig.json` path alias resolves, and an import that does not exist is reported
- [x] A file that no `tsconfig.json` includes is linted without an error
- [x] JSX in a `.ts` file is reported as a parsing error
- [x] A component in `packages/web/src/` is linted from a config file at the repository root
- [x] A file the project ignores is not linted, and the README shows how to ignore generated files

**Spec changes applied:** Configuration function (MODIFIED), Linted files (MODIFIED), JSX file names (MODIFIED), TypeScript syntax (ADDED), TypeScript rules (ADDED), Valid TypeScript (ADDED), Unused variables (ADDED), Import resolution (ADDED), Ignored files (ADDED).

**Tracker item:** [Issue 5](https://github.com/LaunchWare/eslint-config-react/issues/5)

### Bug: The package cannot be loaded with require

**Blocked by:** Lint TypeScript files.

**What happens:** `require("@launchware/eslint-config-react")` throws `ReferenceError: require is not defined in ES module scope`. **What should happen:** it returns the same `getConfiguration` function as `import`.

**To reproduce:** build the package and `require` it from a `.cjs` file. Do not use `node -e`, which hides the error.

#### Acceptance Criteria

- [x] A CommonJS ESLint config file can load the package and lint a project
- [x] `import` still works

**Spec changes applied:** Module systems (ADDED).

**Tracker item:** [Issue 6](https://github.com/LaunchWare/eslint-config-react/issues/6)

### User story: Install in a current project

**Blocked by:** The package cannot be loaded with require.

**As a** project developer\
**I want to** install the package next to supported versions of ESLint and TypeScript\
**So that** I can use it without overriding my package manager

#### Acceptance Criteria

- [x] The packed package installs and lints with npm and pnpm, with no overrides, on ESLint 9.7 with TypeScript 5.6
- [x] It does the same on the latest ESLint 9 with TypeScript 6.0
- [x] `eslint` and `typescript` are the only packages a project has to provide
- [x] The package does not list itself as a dependency
- [x] The package declares the Node versions it supports: `>=22.12.0`
- [x] The README shows which versions of ESLint and TypeScript to install
- [x] The README explains the "Cannot redefine plugin" error and how to fix it

**Spec changes applied:** Installation (ADDED).

**Tracker item:** [Issue 7](https://github.com/LaunchWare/eslint-config-react/issues/7)

### Chore: Release 0.3.0

**Blocked by:** Install in a current project.

**Why:** projects can only use the changes once they are on npm.

#### Acceptance Criteria

- [ ] 0.3.0 is on npm and installs in an empty project
- [ ] The release notes list every breaking change named in the PRD, and the supported Node versions
- [ ] The README no longer warns against 0.2.0

**Tracker item:** [Issue 8](https://github.com/LaunchWare/eslint-config-react/issues/8)
