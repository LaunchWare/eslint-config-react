import { describe, expect, test } from "vitest"

import { configuredRules, reportsError, reportsRule } from "./reportsRule.js"

describe("React Hooks", () => {
  test("reports a Hook inside a condition as an error", async () => {
    expect(await reportsError("reactHooks/HookInCondition.tsx", "react-hooks/rules-of-hooks")).toBe(
      true,
    )
  })

  test("reports a missing effect dependency as an error", async () => {
    expect(
      await reportsError("reactHooks/MissingDependency.tsx", "react-hooks/exhaustive-deps"),
    ).toBe(true)
  })

  test.each(["react-hooks/rules-of-hooks", "react-hooks/exhaustive-deps"])(
    "accepts correct Hooks under %s",
    async (rule) => {
      expect(await reportsRule("reactHooks/CorrectHooks.tsx", rule)).toBe(false)
    },
  )

  // The plugin's other rules are React Compiler rules.
  test("sets no other rule from the Hooks plugin", async () => {
    const rules = await configuredRules("reactHooks/CorrectHooks.tsx")

    expect(rules.filter((rule) => rule.startsWith("react-hooks/")).sort()).toEqual([
      "react-hooks/exhaustive-deps",
      "react-hooks/rules-of-hooks",
    ])
  })
})
