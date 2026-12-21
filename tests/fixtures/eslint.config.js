import { getConfiguration } from "@launchware/eslint-config-react"

const launchware = getConfiguration({ tsconfigRootDirectory: import.meta.dirname })

export default [...launchware.configs.recommended]
