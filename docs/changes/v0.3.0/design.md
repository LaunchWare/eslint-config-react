# Design: Current tooling and native flat config

> Change: `v0.3.0`. PRD: [prd.md](prd.md). Spec changes: [spec-changes.md](spec-changes.md).

## Durable Decisions

- **Base ruleset:** each plugin's own flat config replaces Airbnb and `FlatCompat`. This supersedes [Airbnb is the base ruleset](../../decisions/20250517-airbnb-base-through-flatcompat.md) and needs a `proposed` decision record before it is built.
- **No dependency on `eslint-config-node`:** that package bans default exports, does not put `react` first in import order, and depends on `@eslint/js` 10. This package would have to undo those rules and wait for its next release.
- **Options:** `getConfiguration({ tsconfigRootDir, project })`. `tsconfigRootDirectory` is renamed to match `eslint-config-node` and typescript-eslint. `allowDefaultProject` is removed.
- **No project service:** only rules that need type information use it, and [there are none](../../decisions/20250522-type-checking-left-to-typescript.md). The two remaining options only tell the import resolver where to find path aliases. This departs from issue 1, which asks for the same options as `eslint-config-node`.
- **React Hooks:** only `react-hooks/rules-of-hooks` and `react-hooks/exhaustive-deps`, for now. The plugin's recommended preset also includes React Compiler rules, which this change leaves out.
- **Unused variables:** typescript-eslint's `no-unused-vars` replaces ESLint's own in `.ts` and `.tsx` files, because ESLint's can misreport TypeScript code. It needs no type information.
- **Import plugin:** `eslint-plugin-import-x` with the TypeScript resolver. Rule names change from `import/` to `import-x/`, so consumers must update their own overrides and disable comments.
- **Dependencies:** the plugins, the import resolver and `typescript-eslint` are regular dependencies. `eslint` and `typescript` are the only peers. Flat config passes plugin objects to ESLint directly, so consumers do not need to install them. If a project registers one of these plugins itself from a different installed copy, ESLint can stop with a "Cannot redefine plugin" error; the README explains the fix.
- **`eslint-config-prettier` is dropped:** nothing uses it, and the new base has no formatting rules for it to turn off. This departs from issue 1, which lists it as a peer.
- **Test seam:** run ESLint on fixture files with the array `getConfiguration` returns, and check what it reports.

## Target Design

The array `getConfiguration` returns, in order:

1. `@eslint/js` recommended.
2. `eslint-plugin-import-x`, with its TypeScript settings and resolver.
3. `eslint-plugin-react` recommended and `jsx-runtime`, `eslint-plugin-jsx-a11y` recommended, the two `eslint-plugin-react-hooks` rules, and `eslint-plugin-react-refresh`.
4. The LaunchWare entry, with the typescript-eslint parser and the house rules, for `**/*.{ts,tsx}`.

`@eslint/eslintrc`, `eslint-config-airbnb` and `eslint-plugin-import` are no longer used.

## Stories

### Chore: Fixture tests for the current rules

**Blocked by:** none.

**Why:** later stories replace most of the configuration, and nothing today shows what a change affects.

#### Acceptance Criteria

- [ ] Tests cover import order, JSX file names, the relaxed rules and accessibility
- [ ] The tests run on every pull request

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### User story: Lint TypeScript files

**Blocked by:** Fixture tests for the current rules.

**As a** project developer\
**I want to** lint `.ts` and `.tsx` files that use TypeScript syntax\
**So that** the shared rules work on the code I write

Adds the TypeScript parser and import resolver, and settles the function's options. Which files are linted is left to a later story.

#### Acceptance Criteria

- [ ] Type declarations, annotations and generics parse in `.ts` and `.tsx` files
- [ ] An import through a `tsconfig.json` path alias resolves
- [ ] An import that does not exist is reported
- [ ] A file that no `tsconfig.json` includes is linted without an error
- [ ] An unused variable is reported once, and a type used only in a signature is not reported

**Spec changes applied:** Configuration function (MODIFIED), TypeScript syntax (ADDED), Import resolution (ADDED), Unused variables (ADDED).

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### User story: Enforce React rules without Airbnb

**Blocked by:** Lint TypeScript files.

**As a** project developer\
**I want to** get React, accessibility and Hooks rules from maintained plugins\
**So that** the rules support current React and do not fight my formatter

#### Acceptance Criteria

- [ ] A Hook called inside a condition is reported
- [ ] A missing effect dependency is reported
- [ ] No React Compiler rule is enabled
- [ ] An image without alternative text is still reported
- [ ] The house rules behave as they did before
- [ ] No formatting rule, such as quote style or indentation, is reported
- [ ] The package no longer uses Airbnb's config or `FlatCompat`

**Spec changes applied:** Base ruleset (MODIFIED), React Hooks (ADDED), React Refresh (ADDED).

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### User story: Lint React files outside src

**Blocked by:** Lint TypeScript files.

**As a** project developer with several packages in one repository\
**I want to** lint `.ts` and `.tsx` files wherever they are\
**So that** no package is skipped without my noticing

#### Acceptance Criteria

- [ ] A component in `packages/web/src/` is linted from a config file at the repository root
- [ ] A TypeScript file at the root of the project is linted

**Spec changes applied:** Linted files (MODIFIED).

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### Bug: The package cannot be loaded with require

**Blocked by:** none.

**What happens:** `require("@launchware/eslint-config-react")` throws `ReferenceError: require is not defined in ES module scope`. **What should happen:** it returns the same `getConfiguration` function as `import`.

**To reproduce:** build the package and `require` it from a `.cjs` file. Do not use `node -e`, which hides the error.

#### Acceptance Criteria

- [ ] `getConfiguration` can be called from a CommonJS ESLint config file
- [ ] `import` still works

**Spec changes applied:** Module systems (ADDED).

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### User story: Install in a current project

**Blocked by:** Enforce React rules without Airbnb.

**As a** project developer\
**I want to** install the package next to current versions of ESLint and TypeScript\
**So that** I can use it without overriding my package manager

The peer ranges are `eslint` ^9.7 and `typescript` >=5.6 <6.1. The plugins become regular dependencies, with `typescript-eslint` at ^8.56.

#### Acceptance Criteria

- [ ] The packed package installs with npm and pnpm in an empty project with ESLint 9 and TypeScript 6.0, with no overrides
- [ ] `eslint` and `typescript` are the only peer dependencies
- [ ] The package does not list itself as a dependency
- [ ] The README explains the "Cannot redefine plugin" error and how to fix it

**Spec changes applied:** Installation (ADDED).

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)

### Chore: Release 0.3.0

**Blocked by:** all of the above.

**Why:** projects can only use the changes once they are on npm.

#### Acceptance Criteria

- [ ] 0.3.0 is on npm and installs in an empty project
- [ ] The release notes list the renamed option, the removed option and the new import rule prefix
- [ ] The README no longer warns against 0.2.0, and its example uses the new option name

**Tracker item:** [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1)
