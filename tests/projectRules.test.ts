import { describe, expect, test } from "vitest"

import {
  jsxA11yDefaultExportEslint,
  reactRefreshDefaultExportEslint,
  reportedRules,
  reportsRule,
  ruleOnlyEslint,
  samePluginObjectsEslint,
  secondPluginCopyEslint,
} from "./reportsRule.js"

// The README explains this error and its fixes.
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

  // Both plugins' default exports differ from the object in their own configs, so one installed
  // copy is enough to cause the error.
  test.each([
    ["jsx-a11y", jsxA11yDefaultExportEslint],
    ["react-refresh", reactRefreshDefaultExportEslint],
  ])("cannot register the default export of %s", async (name, eslint) => {
    await expect(reportedRules(fixture, eslint)).rejects.toThrow(`Cannot redefine plugin "${name}"`)
  })

  test("can register the plugin objects this package registers", async () => {
    expect(await reportedRules(fixture, samePluginObjectsEslint)).toEqual([rule])
  })
})
