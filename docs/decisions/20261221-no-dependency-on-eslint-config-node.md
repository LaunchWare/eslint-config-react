# The package does not depend on eslint-config-node

| Status | proposed   |
| :----- | :--------- |
| Date   | 2026-12-21 |
| Change | `v0.3.0`   |

## Context

`@launchware/eslint-config-node` uses the same TypeScript and import plugins. [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1) suggests depending on it and adding the React rules on top, so that the shared rules live in one place.

## Decision

This package uses the plugins directly and does not depend on `@launchware/eslint-config-node`. That package remains a model for the TypeScript setup.

## Alternatives Considered

- **Depend on `@launchware/eslint-config-node` and add a React layer:** ruled out because this package would have to undo some of its rules. It bans default exports and does not put `react` first in import order. Its `main` branch also depends on `@eslint/js` 10, and its changes are not on npm yet, so 0.3.0 would have to wait for its next release.

## Consequences

- The two packages can release on their own schedules, and support different ESLint versions.
- Rules that both packages share, such as import order, are kept in two places and can drift apart.
