import { describe, expect, test } from "vitest"

import { reportsRule } from "./lint-fixture.js"

describe("JSX file names", () => {
  test("reports JSX in a .ts file", async () => {
    expect(await reportsRule("jsx-file-names/jsx-in-ts.ts", "react/jsx-filename-extension")).toBe(
      true,
    )
  })

  test("accepts JSX in a .tsx file", async () => {
    expect(await reportsRule("jsx-file-names/jsx-in-tsx.tsx", "react/jsx-filename-extension")).toBe(
      false,
    )
  })
})
