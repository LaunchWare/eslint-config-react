const { getConfiguration } = require("@launchware/eslint-config-react")

const launchware = getConfiguration({ tsconfigRootDir: __dirname })

module.exports = [...launchware.configs.recommended]
