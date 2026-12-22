# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.3.0] - 2026-12-22

This release supports Node 22.12 or later, ESLint 9.7 or later 9.x, and TypeScript 5.6 to 6.0. Version 0.2.0 could not be installed from npm.

### Breaking changes

- The `tsconfigRootDirectory` option is now `tsconfigRootDir`.
- The `allowDefaultProject` option is removed. Files that no `tsconfig.json` includes are linted without it.
- The `project` option takes only a path, a glob or a list of them. It is used to resolve imports, and a path that does not exist is an error.
- Import rules change prefix from `import/` to `import-x/`. Update your own rule settings and `eslint-disable` comments.
- Airbnb's rules are gone, including its formatting rules. The recommended rules of ESLint and of the import, React and accessibility plugins replace them.
- typescript-eslint's recommended rules, such as `@typescript-eslint/no-explicit-any`, are on in `.ts` and `.tsx` files.
- `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps` and `react-refresh/only-export-components` are on, as errors.
- `.ts` and `.tsx` files are linted wherever they are, not only under `src/`. Generated files are included, so add your own `ignores` entry for them.
- Node 20 is no longer supported.
- ESLint 9.0 to 9.6 are no longer supported.

### Added

- TypeScript syntax is parsed in `.ts` and `.tsx` files.
- Imports resolve through the path aliases in `tsconfig.json`.

### Changed

- ESLint and TypeScript are the only packages a project has to provide. The plugins come with this package, so remove the ones you installed only for it.

### Fixed

- The package installs with npm and pnpm, without overrides.
- `require("@launchware/eslint-config-react")` works.
