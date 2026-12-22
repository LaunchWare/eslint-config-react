import path from "node:path"

import { ESLint } from "eslint"

export const fixturesDirectory = path.join(import.meta.dirname, "fixtures")
export const sourceDirectory = path.join(fixturesDirectory, "src")

// The fixtures are a small project of their own. Its config file loads this package by name, so
// ESLint runs the built package, the way a consumer's project would.
const eslintWith = (configFile: string) =>
  new ESLint({
    cwd: fixturesDirectory,
    overrideConfigFile: path.join(fixturesDirectory, configFile),
  })

const rootEslint = eslintWith("eslint.config.js")

/** Lints with every package's `tsconfig.json` listed in `project`, not only the root one. */
export const packagesEslint = eslintWith("packages.eslint.config.js")

/** Lints a project that ignores its generated files. */
export const ignoresEslint = eslintWith("ignores.eslint.config.js")

/** Lints with a CommonJS config file, which loads the package with `require`. */
export const commonjsEslint = eslintWith("commonjs.eslint.config.cjs")

/** Lints a project that turns a plugin's rule off without registering the plugin. */
export const ruleOnlyEslint = eslintWith("ruleOnly.eslint.config.js")

/** Lints a project that registers its own copy of a plugin this package registers. */
export const secondPluginCopyEslint = eslintWith("secondPluginCopy.eslint.config.js")

/** Lints a project that registers the default export of `eslint-plugin-jsx-a11y`. */
export const jsxA11yDefaultExportEslint = eslintWith("jsxA11yDefaultExport.eslint.config.js")

/** Lints a project that registers the default export of `eslint-plugin-react-refresh`. */
export const reactRefreshDefaultExportEslint = eslintWith(
  "reactRefreshDefaultExport.eslint.config.js",
)

/** Lints a project that registers the same plugin objects as this package. */
export const samePluginObjectsEslint = eslintWith("samePluginObjects.eslint.config.js")

/** Whether ESLint picks up one fixture when it lints the whole fixture project. */
export const isLinted = async (fixture: string, eslint = rootEslint) => {
  const file = path.join(sourceDirectory, fixture)
  const results = await eslint.lintFiles(["."])
  return results.some(({ filePath }) => filePath === file)
}

/** The names of the rules the configuration sets for one fixture, including those set to "off". */
export const configuredRules = async (fixture: string, eslint = rootEslint) => {
  const config = await eslint.calculateConfigForFile(path.join(sourceDirectory, fixture))
  return Object.keys(config?.rules ?? {})
}

const lintFixture = async (fixture: string, eslint = rootEslint) => {
  const [result] = await eslint.lintFiles([path.join(sourceDirectory, fixture)])

  // An ignored or unparsable file reports no rules, so it would hide a missing report.
  const unchecked = result.messages.filter(({ ruleId }) => ruleId === null)
  if (unchecked.length > 0) {
    throw new Error(`${fixture}: ${unchecked.map(({ message }) => message).join("\n")}`)
  }

  return result.messages
}

/** The message ESLint gives when it cannot parse one fixture, or undefined if it can. */
export const parsingError = async (fixture: string) => {
  const [result] = await rootEslint.lintFiles([path.join(sourceDirectory, fixture)])
  return result.messages.find(({ fatal }) => fatal)?.message
}

/** The names of every rule reported for one fixture. */
export const reportedRules = async (fixture: string, eslint = rootEslint) =>
  (await lintFixture(fixture, eslint)).map(({ ruleId }) => ruleId)

const messagesForRule = async (fixture: string, rule: string, eslint = rootEslint) => {
  // A rule that is not in the configuration is never reported. Without this check, a test that
  // expects a rule not to be reported would still pass after the rule is renamed or removed.
  if (!(await configuredRules(fixture, eslint)).includes(rule)) {
    throw new Error(`${fixture}: the configuration has no setting for ${rule}`)
  }

  return (await lintFixture(fixture, eslint)).filter(({ ruleId }) => ruleId === rule)
}

/**
 * Lints one fixture and says whether `rule` is reported.
 * `fixture` is a path relative to the fixture project's `src/`.
 */
export const reportsRule = async (fixture: string, rule: string, eslint = rootEslint) =>
  (await messagesForRule(fixture, rule, eslint)).length > 0

/** Like `reportsRule`, but only counts reports that make a lint run fail. */
export const reportsError = async (fixture: string, rule: string) =>
  (await messagesForRule(fixture, rule)).some(({ severity }) => severity === 2)
