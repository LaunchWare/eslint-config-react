import path from "node:path"

import { ESLint } from "eslint"

const fixturesDirectory = path.join(import.meta.dirname, "fixtures")
export const sourceDirectory = path.join(fixturesDirectory, "src")

// The fixtures are a small project of their own. Its config file loads this package by name, so
// ESLint runs the built package, the way a consumer's project would.
const eslint = new ESLint({
  cwd: fixturesDirectory,
  overrideConfigFile: path.join(fixturesDirectory, "eslint.config.js"),
})

/**
 * Lints one fixture and says whether `rule` is reported.
 * `fixture` is a path relative to the fixture project's `src/`.
 */
export const reportsRule = async (fixture: string, rule: string) => {
  const file = path.join(sourceDirectory, fixture)

  // A rule that is not in the configuration is never reported. Without this check, a test that
  // expects a rule not to be reported would still pass after the rule is renamed or removed.
  const config = await eslint.calculateConfigForFile(file)
  if (config?.rules?.[rule] === undefined) {
    throw new Error(`${fixture}: the configuration has no setting for ${rule}`)
  }

  const [result] = await eslint.lintFiles([file])

  // An ignored or unparsable file reports no rules, so it would hide a missing report the same way.
  const unchecked = result.messages.filter(({ ruleId }) => ruleId === null)
  if (unchecked.length > 0) {
    throw new Error(`${fixture}: ${unchecked.map(({ message }) => message).join("\n")}`)
  }

  return result.messages.some(({ ruleId }) => ruleId === rule)
}
