import { describe, expect, test } from "vitest"

import { ignoresEslint, isLinted, reportedRules, reportsRule } from "./reportsRule.js"

describe("linted files", () => {
  test("checks a nested package against the base ruleset", async () => {
    expect(await reportsRule("../packages/web/src/ListWithoutKeys.tsx", "react/jsx-key")).toBe(true)
  })

  test("checks a nested package against the house rules", async () => {
    expect(await reportsRule("../packages/web/src/reactAfterExternal.tsx", "import-x/order")).toBe(
      true,
    )
  })

  test("lints a file that no tsconfig.json includes", async () => {
    expect(await isLinted("../scripts/outsideTsconfig.ts")).toBe(true)
    expect(await reportedRules("../scripts/outsideTsconfig.ts")).toEqual([])
  })

  test.each(["moduleFile.mts", "commonFile.cts"])("does not lint %s", async (script) => {
    expect(await isLinted(`../scripts/${script}`)).toBe(false)
  })
})

describe("ignored files", () => {
  const generated = "ignoredFiles/routeTree.gen.ts"

  test("lints a generated file the project does not ignore", async () => {
    expect(await reportsRule(generated, "@typescript-eslint/no-explicit-any")).toBe(true)
  })

  test("does not lint a generated file the project ignores", async () => {
    expect(await isLinted(generated, ignoresEslint)).toBe(false)
  })
})
