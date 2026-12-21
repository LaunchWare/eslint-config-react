import { describe, expect, test } from "vitest"

import { lintFixture } from "./lint-fixture.js"

describe("accessibility", () => {
  test("reports an image without alternative text", async () => {
    expect(await lintFixture("accessibility/image-without-alt.tsx")).toContain("jsx-a11y/alt-text")
  })

  test("accepts an image with alternative text", async () => {
    expect(await lintFixture("accessibility/image-with-alt.tsx")).not.toContain("jsx-a11y/alt-text")
  })
})
