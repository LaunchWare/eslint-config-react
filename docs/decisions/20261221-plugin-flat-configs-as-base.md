# Each plugin's own flat config is the base ruleset

| Status     | proposed                                |
| :--------- | :-------------------------------------- |
| Date       | 2026-12-21                              |
| Change     | `v0.3.0`                                |
| Supersedes | 20250517-airbnb-base-through-flatcompat |

## Context

Airbnb's config accepts only ESLint 7 and 8, has no flat config version, and is no longer maintained. Its formatting rules conflict with Prettier. The plugins it wraps now publish flat configs of their own.

## Decision

The base ruleset is the recommended flat config of ESLint and of the import, React and accessibility plugins, with typescript-eslint's recommended rules added for `.ts` and `.tsx` files. The two long-standing React Hooks rules and the React Refresh rule are turned on one by one. LaunchWare's house rules still come last.

`eslint-plugin-import-x` replaces `eslint-plugin-import`. Airbnb's config and `FlatCompat` are removed.

## Alternatives Considered

- **Keep Airbnb through `FlatCompat`:** ruled out because its peer dependencies cannot be met with ESLint 9, and it brings formatting rules.
- **Turn off only the ESLint rules that misreport TypeScript, without typescript-eslint's recommended rules:** ruled out because the recommended rules already turn them off, need no type information, and are in use in nextnotes.

## Consequences

- Rules that only Airbnb turned on, such as `react/destructuring-assignment`, are no longer enforced.
- Import rules change prefix from `import/` to `import-x/`, so consumers must update their own overrides and disable comments.
- The configuration no longer enforces formatting.
- An update to a plugin can change its recommended rules, and so what this package reports.
