import { existsSync } from "node:fs"
import path from "node:path"

import eslint from "@eslint/js"
import { normalizeOptions, resolve } from "eslint-import-resolver-typescript"
import tsEslint from "typescript-eslint"
import importPlugin from "eslint-plugin-import-x"
import reactPlugin from "eslint-plugin-react"
import reactHooksPlugin from "eslint-plugin-react-hooks"
import { reactRefresh } from "eslint-plugin-react-refresh"
import a11yPlugin from "eslint-plugin-jsx-a11y"
import globals from "globals"

const typeScriptExtensions = [".ts", ".tsx", ".mts", ".cts"]

const globCharacters = /[*?[\]{}()!]/

// The resolver does not report a missing file. It uses the tsconfig.json in the working directory
// instead, so a mistyped path would work from one directory and not from another.
const checkProjectExists = (tsconfigRootDir: string, file: string) => {
  const resolved = path.resolve(tsconfigRootDir, file)
  if (!globCharacters.test(file) && !existsSync(resolved)) {
    throw new Error(
      `@launchware/eslint-config-react: TypeScript config file not found: ${resolved}. Check \`tsconfigRootDir\` and \`project\`.`,
    )
  }
}

export const getConfiguration = ({
  tsconfigRootDir,
  project = "tsconfig.json",
}: {
  /** The directory that holds the project's `tsconfig.json`. */
  tsconfigRootDir: string
  /** Paths or globs of the TypeScript config files, relative to `tsconfigRootDir`. */
  project?: string | string[]
}) => {
  const projects = [project].flat()
  projects.forEach((file) => checkProjectExists(tsconfigRootDir, file))

  const resolverOptions = normalizeOptions({
    project: projects.map((file) => path.resolve(tsconfigRootDir, file)),
    noWarnOnMultipleProjects: true,
  })

  const flatConfig = tsEslint.config(
    eslint.configs.recommended,

    {
      name: "@launchware/eslint-config-react/node-globals",
      files: ["**/*.{js,mjs,cjs}"],
      languageOptions: { globals: globals.node },
    },

    importPlugin.flatConfigs.recommended,

    // The parser and resolver are passed as objects. By name, the import plugin would look them up
    // from the project, where pnpm does not put this package's dependencies.
    //
    // TypeScript reports a missing named or default import itself, and the default rule rejects
    // imports that TypeScript accepts, such as `import React from "react"`. Both rules are off in
    // JavaScript files too, so that an import is treated the same in either language.
    {
      name: "@launchware/eslint-config-react/import-resolution",
      settings: {
        "import-x/extensions": [...typeScriptExtensions, ".js", ".jsx", ".mjs", ".cjs"],
        "import-x/external-module-folders": ["node_modules", "node_modules/@types"],
        "import-x/parsers-next": [{ parser: tsEslint.parser, extensions: typeScriptExtensions }],
        "import-x/resolver-next": [
          // Not createTypeScriptImportResolver: given several tsconfig.json files, it loses their path
          // aliases when ESLint's working directory is not the process's, as can happen in an editor.
          {
            interfaceVersion: 3,
            name: "@launchware/eslint-config-react/typescript-resolver",
            resolve: (source: string, file: string) => resolve(source, file, resolverOptions),
          },
        ],
      },
      rules: {
        "import-x/named": "off",
        "import-x/default": "off",
      },
    },

    reactPlugin.configs.flat.recommended,
    reactPlugin.configs.flat["jsx-runtime"],
    {
      name: "@launchware/eslint-config-react/react-version",
      settings: { react: { version: "detect" } },
    },
    a11yPlugin.flatConfigs.recommended,

    // The plugin's recommended config also turns on React Compiler rules, so its two long-standing
    // rules are set one by one.
    {
      name: "@launchware/eslint-config-react/react-hooks",
      plugins: { "react-hooks": reactHooksPlugin },
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "error",
      },
    },

    {
      name: "@launchware/eslint-config-react/react-refresh",
      plugins: { "react-refresh": reactRefresh.plugin },
      rules: { "react-refresh/only-export-components": "error" },
    },

    // typescript-eslint's own entries also match other files. `files` here replaces their patterns.
    // Without tsconfigRootDir, its parser can stop when one process lints several packages.
    {
      name: "@launchware/eslint-config-react/typescript",
      files: ["**/*.{ts,tsx}"],
      extends: [tsEslint.configs.recommended],
      languageOptions: { parserOptions: { tsconfigRootDir } },
    },

    {
      name: "@launchware/eslint-config-react/react",
      files: ["**/*.{ts,tsx}"],
      languageOptions: {
        globals: globals.browser,
      },
      rules: {
        // General best practices
        "no-shadow": "off",
        "no-use-before-define": "off",
        "no-underscore-dangle": "off",
        semi: "off",

        // React-specific
        "react/prop-types": "off",
        "react/react-in-jsx-scope": "off",
        "react/jsx-filename-extension": ["error", { extensions: [".jsx", ".tsx"] }],
        "react/jsx-props-no-spreading": "off",

        // A11y
        // (optional additions depending on your team’s commitment to accessibility)

        // Import rules
        "import-x/extensions": ["off"],
        "import-x/order": [
          "error",
          {
            groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
            pathGroups: [
              {
                pattern: "react",
                group: "external",
                position: "before",
              },
            ],
            pathGroupsExcludedImportTypes: ["react"],
            "newlines-between": "always",
            alphabetize: {
              order: "asc",
              caseInsensitive: true,
            },
          },
        ],
        "import-x/prefer-default-export": "off",
        "import-x/no-cycle": "off",
        "import-x/no-named-as-default": "off",
        "import-x/no-named-as-default-member": "off",
      },
    },
  )

  const config = {
    meta: {
      name: "@launchware/eslint-config-react",
      version: "0.3.0",
    },
    configs: {
      recommended: flatConfig,
    },
  }

  return config
}
