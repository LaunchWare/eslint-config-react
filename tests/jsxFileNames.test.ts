import { describe, expect, test } from "vitest"

import { reportsRule } from "./reportsRule.js"

describe("JSX file names", () => {
  test("reports JSX in a .ts file", async () => {
    expect(await reportsRule("jsxFileNames/JsxInTs.ts", "react/jsx-filename-extension")).toBe(true)
  })

  test("accepts JSX in a .tsx file", async () => {
    expect(await reportsRule("jsxFileNames/JsxInTsx.tsx", "react/jsx-filename-extension")).toBe(
      false,
    )
  })
})
