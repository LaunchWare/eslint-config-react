# Airbnb is the base ruleset, loaded through FlatCompat

| Status | accepted                                                       |
| :----- | :------------------------------------------------------------- |
| Date   | 2025-05-17                                                     |
| Change | none (recorded at onboarding from git history, commit de663d2) |

## Context

The package has built on `eslint-config-airbnb` since its first version. Airbnb's config has no flat config version, so the [move to flat config](20241024-flat-config-only.md) could not load it directly, and 0.1.0 shipped without it.

## Decision

Airbnb's rules are the base, translated to flat config by `FlatCompat` from `@eslint/eslintrc`. LaunchWare's own rules are applied after them.

The history gives no reason for bringing Airbnb back.

## Alternatives Considered

- **No Airbnb rules:** shipped in 0.1.0, with the Airbnb line commented out, and reversed in 0.1.1.

## Consequences

- Airbnb's formatting rules, such as `quotes` and `indent`, are active and can conflict with Prettier.
- `eslint-config-airbnb` 19 accepts only ESLint 7 and 8, while this package requires ESLint 9.
- The [v0.3.0 change](../changes/v0.3.0/prd.md) plans to replace this base. This record stays in force until a new one supersedes it.
