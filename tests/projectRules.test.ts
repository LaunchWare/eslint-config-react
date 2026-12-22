import { describe, expect, test } from "vitest"

import { reportsRule, ruleOnlyEslint, secondPluginCopyEslint } from "./reportsRule.js"

// The README explains this error and its fix.
describe("a project that changes a plugin's rule", () => {
  const fixture = "reactHooks/MissingDependency.tsx"
  const rule = "react-hooks/exhaustive-deps"

  test("cannot register its own copy of the plugin", async () => {
    await expect(reportsRule(fixture, rule, secondPluginCopyEslint)).rejects.toThrow(
      'Cannot redefine plugin "react-hooks"',
    )
  })

  test("can set the rule without registering the plugin", async () => {
    expect(await reportsRule(fixture, rule)).toBe(true)
    expect(await reportsRule(fixture, rule, ruleOnlyEslint)).toBe(false)
  })
})
