# PRD: Current tooling and native flat config

| Change id    | `v0.3.0`                                                              |
| :----------- | :-------------------------------------------------------------------- |
| Product lead | Dan Pickett                                                           |
| Tracker item | [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1) |
| Status       | draft                                                                 |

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
- React Hooks and React Refresh rules.
- `.ts` and `.tsx` files linted wherever they are.
- ESLint and TypeScript as the only peer dependencies, with ranges that match released versions.
- A working CommonJS entry point.
- Fixture tests.

## What This Change Isn't

- **Type-checked rules.** Type checking is [left to TypeScript](../../decisions/20250522-type-checking-left-to-typescript.md), in this version and later ones.
- **A dependency on `@launchware/eslint-config-node`.** This package uses the same plugins directly.
- **ESLint 10 support.** `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not accept it yet.
- **React Compiler rules.** Only the two long-standing Hooks rules are enabled for now.
- **New house rules.** The [current choices](../../decisions/20250517-house-rules-over-airbnb.md) stay.

## Who It Serves and Why

### Project developer

Adds the package to a new or existing React project, and expects it to install and lint TypeScript with no extra setup. The nextnotes project copies these rules locally today and plans to switch back once 0.3.0 is published.

### Maintainer

Changes the shared rules with confidence, because tests show what a change affects.

## Hypotheses and Measures

### Hypothesis 1

| We believe that:         | a package that installs cleanly and reads TypeScript removes the need for local copies of the rules |
| :----------------------- | :-------------------------------------------------------------------------------------------------- |
| To verify that, we will: | publish 0.3.0 and move nextnotes back to it                                                         |
| And measure:             | whether nextnotes still needs its local copy                                                        |
| We are right if:         | nextnotes uses the package and deletes the copy                                                     |

## What It Needs to Do

All needed for launch.

### Read TypeScript

Parse `.ts` and `.tsx` files, and resolve imports the way TypeScript does, including path aliases.

### Enforce React rules without Airbnb

Cover React, accessibility, Hooks and React Refresh from each plugin's own flat config.

### Install in a current project

Install with ESLint 9 and TypeScript 5.6 to 6.0, without overrides or warnings about unmet peers.

### Load from either module system

Work with both `import` and `require`.

## Technical Notes

- `eslint-config-node` on `main` is the model for the TypeScript setup. It has changes that are not on npm yet, including support for ESLint 10.
- typescript-eslint 8.77 accepts TypeScript below 6.1, which sets the upper limit here.
- 0.3.0 breaks existing setup code in three ways: an option is renamed, an option is removed, and import rules change prefix. The release notes must list them.

## Milestones

### Milestone 1

_We know we are done when nextnotes lints with 0.3.0 from npm and its local copy of the rules is gone._
