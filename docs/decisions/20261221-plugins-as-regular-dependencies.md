# ESLint plugins are regular dependencies

| Status | proposed   |
| :----- | :--------- |
| Date   | 2026-12-21 |
| Change | `v0.3.0`   |

## Context

Version 0.2.0 lists nine plugins and configs as peer dependencies, next to ESLint. Consumers have to install each one, and some of the ranges cannot be met. Peers were needed when ESLint looked plugins up by name from the consuming project. Flat config passes plugin objects to ESLint directly, so it no longer looks them up.

## Decision

The plugins, the import resolver and `typescript-eslint` are regular dependencies. `eslint` and `typescript` are the only peer dependencies.

## Alternatives Considered

- **Keep the plugins as peer dependencies:** a common choice for shared configs, and it lets a project choose the plugin versions. Ruled out because every consumer would have to install and update packages that only this one uses.

## Consequences

- A project installs this package, ESLint and TypeScript, and nothing else.
- This package decides the plugin versions. A project gets a newer one through a release here, or within the declared range.
- If a project registers one of the same plugins from a different installed copy, ESLint can stop with a "Cannot redefine plugin" error. The README explains the fix.
- Making a plugin a peer again would break consumers.
