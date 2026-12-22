import { getConfiguration } from "@launchware/eslint-config-react"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

export default [
  ...launchware.configs.recommended,
  { rules: { "react-hooks/exhaustive-deps": "off" } },
]
