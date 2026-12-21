# LaunchWare's own rules override the base

| Status | accepted                                                       |
| :----- | :------------------------------------------------------------- |
| Date   | 2025-05-17                                                     |
| Change | none (recorded at onboarding from git history, commit 0d3eb93) |

## Context

Some rules in the base ruleset do not suit LaunchWare's React and TypeScript projects. Most of these choices date from the first version, in August 2023. Commit 0d3eb93 settled the current set.

## Decision

LaunchWare's rules come last and win over the base:

- **Turned off:** `no-shadow`, `no-use-before-define`, `no-underscore-dangle`, `semi`, `react/prop-types`, `react/react-in-jsx-scope`, `react/jsx-props-no-spreading`, `import/extensions`, `import/prefer-default-export`, `import/no-cycle`, `import/no-named-as-default` and `import/no-named-as-default-member`.
- **Set:** import order, with `react` first among external packages, and JSX only in `.jsx` and `.tsx` files.

The history gives no reason for the individual choices. [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1) confirms that they stay when the base changes.

## Alternatives Considered

- **Forbid file extensions in imports:** enforced until 0.1.2, then turned off. No reason is recorded.
- **Warn when a file exports more than components (`react-refresh/only-export-components`):** on until 0.1.2, then removed. No reason is recorded. Issue 1 plans to bring React Refresh rules back.

## Consequences

- A change of base ruleset must keep these choices.
- The base cannot reintroduce one of these rules, because LaunchWare's settings are applied last.
