import { getConfiguration } from "@launchware/eslint-config-react"
import reactHooksPlugin from "eslint-plugin-react-hooks"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

// Stands in for another installed version of the plugin: the same content in a different object.
const secondCopy = { ...reactHooksPlugin }

export default [
  ...launchware.configs.recommended,
  { plugins: { "react-hooks": secondCopy }, rules: { "react-hooks/exhaustive-deps": "off" } },
]
