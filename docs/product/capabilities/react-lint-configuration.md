# React Lint Configuration

Gives a React project LaunchWare's shared lint rules through one function call in its ESLint config file.

The configuration is an ESLint flat config array: a base ruleset followed by LaunchWare's house rules. The reasons for the choices are in the [decisions](../../decisions/).

## Requirements

### Requirement: Configuration function

The package SHALL export a function, `getConfiguration`, that returns an object whose `configs.recommended` is an ESLint flat config array. It SHALL accept `tsconfigRootDir` (required), the directory that holds the project's `tsconfig.json`, and `project`, the path or paths of the TypeScript config files used to resolve imports. It SHALL throw an error that names the file when a path without glob characters does not exist.

#### Scenario: Adding the configuration to a project

- **Given** an ESLint config file that loads `getConfiguration`
- **When** it calls the function with its root directory and spreads `configs.recommended` into its exported array
- **Then** ESLint applies the shared rules to the project

#### Scenario: A mistyped project path

- **Given** an ESLint config file that sets `project` to a file that does not exist
- **When** ESLint loads it
- **Then** it stops with an error that names the missing file

### Requirement: Linted files

The house rules SHALL apply to every `.ts` and `.tsx` file in the project. The base ruleset SHALL apply to those files and to every `.js`, `.mjs` and `.cjs` file.

#### Scenario: A component in a nested package

- **Given** a file `packages/web/src/Button.tsx` and a config file at the repository root
- **When** ESLint runs
- **Then** the file is checked against the base ruleset and the house rules

#### Scenario: A JavaScript file

- **Given** a file `scripts/build.js`
- **When** ESLint runs
- **Then** the file is checked against the base ruleset only

### Requirement: Base ruleset

The configuration SHALL enforce the recommended rules of ESLint and of its import, React and accessibility plugins, except where a house rule differs. It SHALL NOT enforce formatting.

#### Scenario: A list without keys

- **Given** a component that renders a list of elements with no `key`
- **When** ESLint runs
- **Then** it reports `react/jsx-key`

#### Scenario: Double quotes

- **Given** a file that uses double quotes
- **When** ESLint runs
- **Then** it does not report the quote style

### Requirement: Relaxed rules

In files the house rules apply to, the configuration SHALL allow:

- variable shadowing, use before definition, and names that start or end with an underscore
- statements with or without semicolons
- components without `prop-types`, JSX without importing React, and spreading props
- file extensions in imports, files with a single named export, and import cycles
- a default import named like one of the module's named exports, and a named export read through the default import

#### Scenario: Spreading props

- **Given** a component under `src/` that renders `<div {...props} />` without importing React
- **When** ESLint runs
- **Then** it reports neither the spread nor the missing import

### Requirement: Import order

In files the house rules apply to, imports SHALL be grouped in this order: built-in, external, internal, parent, sibling, index. Groups SHALL be separated by a blank line and sorted alphabetically, ignoring case, with `react` before other external packages and separated from them by a blank line.

#### Scenario: React after another package

- **Given** a file under `src/` that imports `zod` and then `react`
- **When** ESLint runs
- **Then** it reports that `react` should come first

### Requirement: JSX file names

In files the house rules apply to, JSX SHALL be reported unless the file extension is `.jsx` or `.tsx`.

#### Scenario: JSX in a .ts file

- **Given** a file `src/button.ts` that contains JSX
- **When** ESLint runs
- **Then** it reports a parsing error

### Requirement: Accessibility

The configuration SHALL report common accessibility mistakes in JSX.

#### Scenario: Image without alternative text

- **Given** a component under `src/` that renders `<img>` with no `alt`
- **When** ESLint runs
- **Then** it reports `jsx-a11y/alt-text`

### Requirement: Globals in JavaScript files

The configuration SHALL treat Node's globals as defined in `.js`, `.mjs` and `.cjs` files.

#### Scenario: A build script

- **Given** a file `scripts/build.js` that reads `process.env` and calls `console.log`
- **When** ESLint runs
- **Then** it reports neither `process` nor `console` as undefined

### Requirement: React Hooks

The configuration SHALL report, as errors, Hooks that are called in a way React does not allow, and Hook dependency lists that leave out a value the Hook uses. It SHALL NOT enable React Compiler rules.

#### Scenario: A Hook inside a condition

- **Given** a component that calls `useState` inside an `if` statement
- **When** ESLint runs
- **Then** it reports `react-hooks/rules-of-hooks`

#### Scenario: A missing dependency

- **Given** a component whose `useEffect` reads a prop that is not in its dependency list
- **When** ESLint runs
- **Then** it reports `react-hooks/exhaustive-deps` as an error, and the lint run fails

### Requirement: React Refresh

The configuration SHALL report, as an error, files whose exports stop React Refresh from updating a component in place.

#### Scenario: A component exported with a helper function

- **Given** a `.tsx` file that exports both a component and a helper function
- **When** ESLint runs
- **Then** it reports `react-refresh/only-export-components`

### Requirement: Import resolution

The configuration SHALL resolve imports the way TypeScript does, including path aliases, and report imports that do not resolve. It SHALL NOT report missing named or default exports, in TypeScript or JavaScript files.

#### Scenario: A path alias

- **Given** a `tsconfig.json` that maps `@/*` to `src/*`
- **When** a file imports `@/user` and `src/user.ts` exists
- **Then** ESLint does not report the import

#### Scenario: A default import that TypeScript allows

- **Given** a `.tsx` or `.js` file that imports `React` from `react`, and a root `tsconfig.json` that does not set `esModuleInterop`
- **When** ESLint runs
- **Then** it does not report `import-x/default`

### Requirement: TypeScript syntax

The configuration SHALL parse TypeScript syntax in `.ts` and `.tsx` files. It SHALL NOT enable rules that need type information.

#### Scenario: A type declaration

- **Given** a file `src/user.ts` that declares a type and uses it in a function signature
- **When** ESLint runs
- **Then** it reports no parsing error

#### Scenario: A file outside every tsconfig.json

- **Given** a `.ts` file that no `tsconfig.json` includes
- **When** ESLint runs
- **Then** the file is linted like any other

### Requirement: TypeScript rules

The configuration SHALL enforce typescript-eslint's recommended rules in `.ts` and `.tsx` files, except where a house rule differs. It SHALL NOT apply them to other files.

#### Scenario: An explicit any

- **Given** a `.ts` file that declares a parameter of type `any`
- **When** ESLint runs
- **Then** it reports `@typescript-eslint/no-explicit-any`

#### Scenario: A CommonJS script

- **Given** a file `scripts/build.cjs` that calls `require("node:path")`
- **When** ESLint runs
- **Then** it does not report `@typescript-eslint/no-require-imports`

### Requirement: Valid TypeScript

The configuration SHALL NOT report a type name as an undefined variable, or function overloads as redeclarations, in `.ts` and `.tsx` files.

#### Scenario: A global type

- **Given** a `.ts` file that declares a parameter of type `NodeJS.Timeout`
- **When** ESLint runs
- **Then** it does not report `NodeJS` as undefined

#### Scenario: Function overloads

- **Given** a `.ts` file that declares two overloads of `format` and then its implementation
- **When** ESLint runs
- **Then** it does not report `format` as already defined

### Requirement: Unused variables

The configuration SHALL report unused variables in `.ts` and `.tsx` files, and SHALL count use in a type as use.

#### Scenario: An unused variable

- **Given** a `.ts` file that declares a variable and never uses it
- **When** ESLint runs
- **Then** it reports `@typescript-eslint/no-unused-vars`, and does not also report `no-unused-vars`

#### Scenario: An import used only as a type

- **Given** a `.ts` file that imports a type and uses it only in a function signature
- **When** ESLint runs
- **Then** it does not report the import as unused

### Requirement: Ignored files

The configuration SHALL NOT ignore any files itself. Files a project ignores in its own ESLint config file SHALL stay ignored.

#### Scenario: A generated file

- **Given** a generated file `src/routeTree.gen.ts` and a project that does not ignore it
- **When** ESLint runs
- **Then** the file is linted like any other

#### Scenario: A generated file the project ignores

- **Given** a project whose ESLint config file has an entry with only `ignores: ["**/*.gen.ts"]`
- **When** ESLint runs
- **Then** `src/routeTree.gen.ts` is not linted

### Requirement: Module systems

The package SHALL load with both `import` and `require`, and give the same `getConfiguration` function either way.

#### Scenario: A CommonJS config file

- **Given** an ESLint config file named `eslint.config.cjs`
- **When** it calls `require("@launchware/eslint-config-react")`
- **Then** it gets `getConfiguration`

### Requirement: Installation

The package SHALL install without dependency conflicts in a project that uses ESLint 9.7 or later in the 9.x line and TypeScript from 5.6 up to, but not including, 6.1. Those two SHALL be the only packages a project has to provide. It SHALL support Node 22.12 and later.

#### Scenario: A new project

- **Given** an empty project with ESLint 9 and TypeScript 6.0
- **When** a developer installs the package with npm or pnpm
- **Then** the install succeeds with no overrides, and ESLint runs without any plugin being installed separately
