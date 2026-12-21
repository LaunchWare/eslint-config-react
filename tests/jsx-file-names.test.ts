import { describe, expect, test } from "vitest"

import { lintFixture } from "./lint-fixture.js"

describe("JSX file names", () => {
  test("reports JSX in a .ts file", async () => {
    expect(await lintFixture("jsx-file-names/jsx-in-ts.ts")).toContain(
      "react/jsx-filename-extension",
    )
  })

  test("accepts JSX in a .tsx file", async () => {
    expect(await lintFixture("jsx-file-names/jsx-in-tsx.tsx")).not.toContain(
      "react/jsx-filename-extension",
    )
  })
})
