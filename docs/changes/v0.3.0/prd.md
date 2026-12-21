# PRD: Current tooling and native flat config

| Change id    | `v0.3.0`                                                              |
| :----------- | :-------------------------------------------------------------------- |
| Product lead | Dan Pickett                                                           |
| Tracker item | [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1) |
| Status       | agreed                                                                |

## Goals and Context

Version 0.2.0 cannot be used in a current project:

- It cannot be installed. The published package lists itself as a `link:` dependency, which npm and pnpm reject.
- Its peer dependencies cannot be met. They ask for `@typescript-eslint/*` 9, which has never been released, and for Airbnb's config, which does not accept ESLint 9. They also rule out TypeScript 6.
- It cannot read TypeScript. No TypeScript parser is set, so a type annotation in a `.ts` or `.tsx` file is a parsing error.
- It lints TypeScript only under `src/`, relative to the ESLint config file, which surprises projects with several packages.
- `require()` of the package throws, although the package advertises it.

The goal is a 0.3.0 release that installs cleanly, reads TypeScript, and keeps LaunchWare's rule choices.

## What This Change Is

- TypeScript parsing and import resolution.
- Native flat configs in place of Airbnb's config and `FlatCompat`.
- typescript-eslint's recommended rules for `.ts` and `.tsx` files, so that valid TypeScript is not reported as an error.
- React Hooks and React Refresh rules, reported as errors.
- Node's globals in `.js`, `.mjs` and `.cjs` files, which Airbnb's config provides today.
- `.ts` and `.tsx` files linted wherever they are.
- ESLint and TypeScript as the only peer dependencies, with ranges that match released versions.
- A working CommonJS entry point.
- Fixture tests.
- A README that shows which versions of ESLint and TypeScript to install, and how to ignore generated files.

## What This Change Isn't

- **Type-checked rules.** Type checking is [left to TypeScript](../../decisions/20250522-type-checking-left-to-typescript.md), in this version and later ones.
- **A dependency on `@launchware/eslint-config-node`.** This package uses the same plugins directly.
- **ESLint 10 support.** `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not accept it yet, so npm refuses to install them next to it without an override. A later change can add it.
- **TypeScript 7 support.** typescript-eslint does not accept it yet.
- **Node 20 support.** Node 20 reached its end of life in April 2026. 0.3.0 needs Node 22.12 or later.
- **React Compiler rules.** Only the two long-standing Hooks rules are enabled for now.
- **New house rules.** The [current choices](../../decisions/20250517-house-rules-over-airbnb.md) stay. The base ruleset does change: it gains typescript-eslint's recommended rules, such as `no-explicit-any`, and loses Airbnb's.
- **Replacements for Airbnb's other rules.** Rules that only Airbnb turned on, such as `react/destructuring-assignment`, are no longer enforced.
- **Every rule nextnotes uses.** It keeps React Compiler rules, `import-x/no-cycle`, `import-x/no-default-export` and `no-console` as its own additions.
- **Ignoring generated files.** Each project lists its own ignores.
- **`.jsx`, `.mts` and `.cts` files.** They are still not linted unless a project adds its own entry for them.

## Who It Serves and Why

### Project developer

Adds the package to a new or existing React project, and expects it to install and lint TypeScript with no extra setup. The nextnotes project copies these rules locally today and plans to switch back once 0.3.0 is published, keeping only the rules this package does not provide.

### Maintainer

Changes the shared rules with confidence, because tests show what a change affects.

## Hypotheses and Measures

### Hypothesis 1

| We believe that:         | a package that installs cleanly and reads TypeScript removes the need for local copies of the rules |
| :----------------------- | :-------------------------------------------------------------------------------------------------- |
| To verify that, we will: | publish 0.3.0 and move nextnotes back to it                                                         |
| And measure:             | which of its copied rules nextnotes still needs                                                     |
| We are right if:         | nextnotes uses the package and keeps only its own additions                                         |

## What It Needs to Do

All needed for launch.

### Read TypeScript

Parse `.ts` and `.tsx` files without reporting valid TypeScript as an error, and resolve imports the way TypeScript does, including path aliases.

### Enforce React rules without Airbnb

Cover React, accessibility, Hooks and React Refresh from each plugin's own flat config. Hooks and React Refresh problems are errors, so they fail a lint run.

### Lint every project file

Lint `.ts` and `.tsx` files wherever they are, and leave the choice of what to ignore to the project. JavaScript files, such as build scripts, can use Node's globals.

### Install in a current project

Install with ESLint 9 and TypeScript 5.6 to 6.0, without overrides or warnings about unmet peers. The newest releases on npm are ESLint 10 and TypeScript 7, so the README shows which versions to ask for.

### Load from either module system

Work with both `import` and `require`.

## Technical Notes

- `eslint-config-node` on `main` is the model for the TypeScript setup. It has changes that are not on npm yet, including support for ESLint 10.
- typescript-eslint 8.77 accepts TypeScript below 6.1, which sets the upper limit here.
- On ESLint 10.17, `eslint-plugin-react` 7.37.5 crashes unless it is wrapped with `@eslint/compat`. `eslint-plugin-jsx-a11y` 6.10.2 ran in a small test. Checked on 2026-12-21.
- npm marks ESLint 9 as no longer supported, so ESLint 10 support should follow soon after this change.
- ESLint's recommended rules report valid TypeScript, such as `NodeJS.Timeout` and function overloads. typescript-eslint's recommended rules turn those checks off, and need no type information.
- 0.3.0 breaks existing projects in these ways, which the release notes must list:
  - An option is renamed.
  - An option is removed.
  - Import rules change prefix.
  - Airbnb's rules are gone, and typescript-eslint's recommended rules, the Hooks rules and the React Refresh rule are new.
  - TypeScript files outside `src/` are now linted, including generated ones.
  - Node 20 is no longer supported.

## Milestones

### Milestone 1

_We know we are done when nextnotes lints with 0.3.0 from npm and has deleted its copies of the rules the package provides._
