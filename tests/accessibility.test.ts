import { describe, expect, test } from "vitest"

import { reportsRule } from "./reportsRule.js"

describe("accessibility", () => {
  test("reports an image without alternative text", async () => {
    expect(await reportsRule("accessibility/ImageWithoutAlt.tsx", "jsx-a11y/alt-text")).toBe(true)
  })

  test("accepts an image with alternative text", async () => {
    expect(await reportsRule("accessibility/ImageWithAlt.tsx", "jsx-a11y/alt-text")).toBe(false)
  })
})
