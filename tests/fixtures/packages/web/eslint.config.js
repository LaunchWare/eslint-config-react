import { getConfiguration } from "@launchware/eslint-config-react"
import tsEslint from "typescript-eslint"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

export default [
  ...launchware.configs.recommended,
  { ...tsEslint.configs.disableTypeChecked, files: ["**/*.ts"] },
]
