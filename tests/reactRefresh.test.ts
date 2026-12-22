import { describe, expect, test } from "vitest"

import { reportsError, reportsRule } from "./reportsRule.js"

const rule = "react-refresh/only-export-components"

describe("React Refresh", () => {
  test("reports a component exported with a helper function as an error", async () => {
    expect(await reportsError("reactRefresh/ComponentWithHelper.tsx", rule)).toBe(true)
  })

  test("accepts a component exported alone", async () => {
    expect(await reportsRule("reactRefresh/ComponentAlone.tsx", rule)).toBe(false)
  })
})
