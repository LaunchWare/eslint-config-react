import { describe, expect, test } from "vitest"

import { packagesEslint, reportsRule } from "./reportsRule.js"

const rule = "import-x/no-unresolved"

describe("import resolution", () => {
  test("resolves a path alias from tsconfig.json", async () => {
    expect(await reportsRule("importResolution/pathAlias.tsx", rule)).toBe(false)
  })

  test.each(["missingFile.tsx", "missingAlias.tsx", "missingPackage.tsx"])(
    "reports an import that does not exist in %s",
    async (fixture) => {
      expect(await reportsRule(`importResolution/${fixture}`, rule)).toBe(true)
    },
  )

  test("resolves a nested package's own path alias when project includes its tsconfig.json", async () => {
    const fixture = "../packages/web/src/main.js"

    expect(await reportsRule(fixture, rule)).toBe(true)
    expect(await reportsRule(fixture, rule, packagesEslint)).toBe(false)
  })

  // TypeScript accepts this import, and the import plugin only does when it finds esModuleInterop.
  test("accepts a default import from a module that uses export =", async () => {
    expect(
      await reportsRule("importResolution/defaultFromExportEquals.tsx", "import-x/default"),
    ).toBe(false)
  })
})
