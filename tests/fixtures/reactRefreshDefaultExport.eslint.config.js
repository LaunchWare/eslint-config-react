import { getConfiguration } from "@launchware/eslint-config-react"
import reactRefreshPlugin from "eslint-plugin-react-refresh"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

export default [
  ...launchware.configs.recommended,
  { plugins: { "react-refresh": reactRefreshPlugin } },
]
