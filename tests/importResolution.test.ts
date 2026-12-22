import path from "node:path"

import { describe, expect, test } from "vitest"
import { getConfiguration } from "@launchware/eslint-config-react"

import { fixturesDirectory, packagesEslint, reportedRules, reportsRule } from "./reportsRule.js"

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

  test.each(["missingNamedExport.ts", "missingNamedExport.js"])(
    "leaves a missing named export to TypeScript in %s",
    async (fixture) => {
      expect(await reportsRule(`importResolution/${fixture}`, "import-x/named")).toBe(false)
    },
  )

  test("reads TypeScript syntax in a module that a JavaScript file imports", async () => {
    expect(await reportedRules("../packages/web/src/main.js", packagesEslint)).toEqual([])
  })

  test.each([
    { project: "tsconfg.json" },
    { project: ["tsconfig.json", "tsconfg.json"] },
  ])(
    "stops when project names a file that does not exist: $project",
    ({ project }) => {
      expect(() => getConfiguration({ tsconfigRootDir: fixturesDirectory, project })).toThrow(
        path.join(fixturesDirectory, "tsconfg.json"),
      )
    },
  )
})
