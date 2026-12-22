import { getConfiguration } from "@launchware/eslint-config-react"

const launchware = getConfiguration({ tsconfigRootDir: import.meta.dirname })

export default [...launchware.configs.recommended, { ignores: ["**/*.gen.ts"] }]
