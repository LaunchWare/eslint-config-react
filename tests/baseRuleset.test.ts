import { describe, expect, test } from "vitest"

import { reportedRules, reportsRule } from "./reportsRule.js"

describe("base ruleset", () => {
  test("reports a list without keys", async () => {
    expect(await reportsRule("baseRuleset/ListWithoutKeys.tsx", "react/jsx-key")).toBe(true)
  })

  test("reports nothing about a file's formatting", async () => {
    expect(await reportedRules("baseRuleset/OddFormatting.tsx")).toEqual([])
  })
})
