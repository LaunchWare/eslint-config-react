# Only ESLint flat config is supported

| Status | accepted                                                       |
| :----- | :------------------------------------------------------------- |
| Date   | 2024-10-24                                                     |
| Change | none (recorded at onboarding from git history, commit 7688a42) |

## Context

ESLint 9 made flat config its default format. Until 0.0.4 this package exported an `.eslintrc.cjs` file. The commit just before this decision notes that Airbnb's config was blocking ESLint 9 support.

## Decision

The package provides an ESLint flat config array and nothing else. It is written in TypeScript and built with Rollup.

## Alternatives Considered

- **Keep the `.eslintrc` format:** used until 0.0.4 and removed. No reason is written down beyond the move to ESLint 9.

## Consequences

- Projects that still use `.eslintrc` files cannot use version 0.1.0 or later.
- Shared configs that exist only in the old format, such as Airbnb's, need a translation layer. See [Airbnb is the base ruleset](20250517-airbnb-base-through-flatcompat.md).
