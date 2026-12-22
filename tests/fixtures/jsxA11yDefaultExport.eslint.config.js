import { getConfiguration } from "@launchware/eslint-config-react"
import a11yPlugin from "eslint-plugin-jsx-a11y"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

export default [...launchware.configs.recommended, { plugins: { "jsx-a11y": a11yPlugin } }]
