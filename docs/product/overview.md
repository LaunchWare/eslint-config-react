# eslint-config-react

LaunchWare's shared ESLint configuration for React projects, published to npm as `@launchware/eslint-config-react`.

## Vision

LaunchWare's React projects follow one set of lint rules, kept in one place. A project adds the package to its ESLint setup and gets the same rules as every other project, without copying them.

## Users

- **Project developer:** adds the configuration to a React project and fixes what it reports.
- **Maintainer:** decides the shared rules and releases new versions.

## Capabilities

- [React lint configuration](capabilities/react-lint-configuration.md): Gives a React project LaunchWare's shared lint rules through one function call in its ESLint config file.

## Non-goals

- **Type checking.** The configuration enables no rules that need type information. Projects run the TypeScript compiler for that. See [the decision](../decisions/20250522-type-checking-left-to-typescript.md).
- **The older `.eslintrc` format.** Only flat config is supported. See [the decision](../decisions/20241024-flat-config-only.md).

## Known limitations

Problems that the [v0.3.0 change](../changes/v0.3.0/prd.md) plans to fix are listed there, including that 0.2.0 cannot be installed from npm.

- **`.jsx`, `.mts` and `.cts` files are skipped.** No file pattern in the configuration matches them. A project can add its own entry with `files: ["**/*.jsx"]`, which makes ESLint lint them with the base rules but not LaunchWare's own. An entry for `.mts` or `.cts` files also has to set a TypeScript parser.
- **No type declarations are published.** A TypeScript config file that imports the package gets no types for `getConfiguration`.

## Glossary

- **Flat config:** ESLint's current configuration format, an array of entries that apply in order, with later entries winning. _Avoid:_ new config
- **Base ruleset:** the third-party rules the configuration starts from, before LaunchWare's own.
- **House rules:** the settings LaunchWare applies after the **base ruleset**, which win over it. _Avoid:_ overrides, custom rules
