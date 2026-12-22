import { describe, expect, test } from "vitest"

import { parsingError, reportsRule } from "./reportsRule.js"

describe("JSX file names", () => {
  test("reports JSX in a .ts file as a parsing error", async () => {
    expect(await parsingError("jsxFileNames/JsxInTs.ts")).toContain("Parsing error")
  })

  test("accepts JSX in a .tsx file", async () => {
    expect(await reportsRule("jsxFileNames/JsxInTsx.tsx", "react/jsx-filename-extension")).toBe(
      false,
    )
  })
})
