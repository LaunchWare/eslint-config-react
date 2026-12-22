# LaunchWare's eslint-config-react

This is the default ESLint configuration for LaunchWare's React projects. It uses ESLint's flat config format.

> **Version 0.2.0 cannot be installed from npm.** It was published with a dependency that npm and pnpm reject. [Issue 1](https://github.com/LaunchWare/eslint-config-react/issues/1) tracks the fix, planned for 0.3.0.

## Installation

```bash
pnpm add -D @launchware/eslint-config-react eslint@9 typescript@6.0
```

Name the versions. Without them, you get ESLint 10 and TypeScript 7, which this package does not support yet.

| Tool       | Supported versions |
| :--------- | :----------------- |
| ESLint     | 9.7 or later 9.x   |
| TypeScript | 5.6 to 6.0         |
| Node       | 22.12 or later     |

The plugins come with the package, so you do not install them yourself.

## Usage

Add the following to your `eslint.config.mjs` (or equivalent) file:

```javascript
import { getConfiguration } from "@launchware/eslint-config-react"

const launchware = getConfiguration({
  // the directory that contains your tsconfig.json
  tsconfigRootDir: import.meta.dirname,
})

export default [
  // ... existing ESLint configs
  ...launchware.configs.recommended,
]
```

Imports are resolved with the path aliases in that directory's `tsconfig.json`. If the packages in a repository have aliases of their own, list every TypeScript config file with `project`. Paths and globs are relative to `tsconfigRootDir`:

```javascript
const launchware = getConfiguration({
  tsconfigRootDir: import.meta.dirname,
  project: ["tsconfig.json", "packages/*/tsconfig.json"],
})
```

Every `.ts` and `.tsx` file in the project is linted, generated ones included. To leave some out, add an entry that has only `ignores`:

```javascript
export default [
  ...launchware.configs.recommended,
  { ignores: ["**/dist/", "**/*.gen.ts"] },
]
```

In a CommonJS config file, such as `eslint.config.cjs`, load the package with `require`:

```javascript
const { getConfiguration } = require("@launchware/eslint-config-react")

const launchware = getConfiguration({ tsconfigRootDir: __dirname })

module.exports = [...launchware.configs.recommended]
```

## Documentation

- [Product overview](docs/product/overview.md): what the package does, and its known limitations
- [What the configuration enforces](docs/product/capabilities/react-lint-configuration.md)
- [Architecture](docs/architecture/overview.md)
- [Decisions](docs/decisions/)
