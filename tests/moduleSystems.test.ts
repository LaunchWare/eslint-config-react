import { describe, expect, test } from "vitest"

import { commonjsEslint, reportedRules, reportsRule } from "./reportsRule.js"

describe("module systems", () => {
  test("lints a project whose config file loads the package with require", async () => {
    expect(
      await reportsRule("baseRuleset/ListWithoutKeys.tsx", "react/jsx-key", commonjsEslint),
    ).toBe(true)
  })

  test.each([
    "accessibility/ImageWithoutAlt.tsx",
    "importResolution/missingAlias.tsx",
    "importResolution/pathAlias.tsx",
    "reactHooks/MissingDependency.tsx",
    "reactRefresh/ComponentWithHelper.tsx",
    "typescript/explicitAny.ts",
    "../scripts/build.cjs",
  ])("reports the same rules for %s with require as with import", async (fixture) => {
    expect(await reportedRules(fixture, commonjsEslint)).toEqual(await reportedRules(fixture))
  })
})
