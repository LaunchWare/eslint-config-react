# Type checking is left to TypeScript

| Status | accepted                                                                                                                         |
| :----- | :------------------------------------------------------------------------------------------------------------------------------- |
| Date   | 2025-05-22                                                                                                                       |
| Change | none (recorded at onboarding from git history, commit 50ef818; the reason was given by the maintainer at onboarding, 2026-12-21) |

## Context

typescript-eslint offers rules that use the TypeScript compiler's type information. The package enabled its `strictTypeChecked` preset until 0.1.3, and 0.2.0 commented it out.

## Decision

Type checking is TypeScript's job and not a concern of ESLint. The configuration enables no rule that needs type information. Projects check types by running the TypeScript compiler.

## Alternatives Considered

- **typescript-eslint's `strictTypeChecked` preset:** used until 0.1.3. Ruled out because it brings type checking into ESLint.

## Consequences

- Linting does not need to load a project's types.
- Problems that only type-aware rules find, such as unhandled promises, are not reported by this package.
- Parsing TypeScript syntax is a separate matter, and is still wanted.
