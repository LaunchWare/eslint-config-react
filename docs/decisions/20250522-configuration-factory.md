# Consumers call a function to get the configuration

| Status | accepted                                                       |
| :----- | :------------------------------------------------------------- |
| Date   | 2025-05-22                                                     |
| Change | none (recorded at onboarding from git history, commit 50ef818) |

## Context

Some settings depend on the project being linted, such as the directory that holds its `tsconfig.json`. A fixed config object cannot know them.

## Decision

The package exports one function, `getConfiguration`. It takes the project's settings and returns the configuration.

## Alternatives Considered

- **A ready-made configuration as the default export:** used from 0.1.0 to 0.1.3. The history does not say why it was replaced.

## Consequences

- Every consumer passes its own root directory.
- There is no default export. Setup written for 0.1.x does not work with 0.2.0.
- The options are part of the package's public contract, so renaming one breaks consumers.
