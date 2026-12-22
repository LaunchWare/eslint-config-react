import { getConfiguration } from "@launchware/eslint-config-react"

const launchware = getConfiguration({
  tsconfigRootDir: import.meta.dirname,
  project: ["tsconfig.json", "packages/*/tsconfig.json"],
})

export default [...launchware.configs.recommended]
