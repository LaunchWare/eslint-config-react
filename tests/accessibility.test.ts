import { describe, expect, test } from "vitest"

import { reportsRule } from "./lint-fixture.js"

describe("accessibility", () => {
  test("reports an image without alternative text", async () => {
    expect(await reportsRule("accessibility/image-without-alt.tsx", "jsx-a11y/alt-text")).toBe(true)
  })

  test("accepts an image with alternative text", async () => {
    expect(await reportsRule("accessibility/image-with-alt.tsx", "jsx-a11y/alt-text")).toBe(false)
  })
})
