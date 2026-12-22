import eslint from "@eslint/js"
import tsEslint from "typescript-eslint"
import importPlugin from "eslint-plugin-import-x"
import reactPlugin from "eslint-plugin-react"
import reactHooksPlugin from "eslint-plugin-react-hooks"
import { reactRefresh } from "eslint-plugin-react-refresh"
import a11yPlugin from "eslint-plugin-jsx-a11y"
import globals from "globals"

export const getConfiguration = ({
  tsconfigRootDirectory,
  project,
  allowDefaultProject,
}: {
  tsconfigRootDirectory: string
  project?: string | boolean | string[] | null
  allowDefaultProject?: string[]
}) => {
  const flatConfig = tsEslint.config(
    eslint.configs.recommended,
    //...tsEslint.configs.strictTypeChecked,

    {
      name: "@launchware/eslint-config-react/node-globals",
      files: ["**/*.{js,mjs,cjs}"],
      languageOptions: { globals: globals.node },
    },

    importPlugin.flatConfigs.recommended,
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

    {
      name: "@launchware/eslint-config-react/react",
      files: ["src/**/*.ts", "src/**/*.tsx"],
      languageOptions: {
        globals: globals.browser,
        parserOptions: {
          tsconfigRootDir: tsconfigRootDirectory,
          project,
          ecmaFeatures: { jsx: true },
          projectService: {
            allowDefaultProject,
          },
        },
      },
      rules: {
        // General best practices
        "no-shadow": "off",
        "no-use-before-define": "off",
        "no-underscore-dangle": "off",
        semi: "off",

        // TypeScript-specific
        //"@typescript-eslint/no-unused-vars": ["error"],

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
      version: "0.2.0",
    },
    configs: {
      recommended: flatConfig,
    },
  }

  return config
}
