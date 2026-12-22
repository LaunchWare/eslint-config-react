import path from "node:path"

import { ESLint } from "eslint"
import { describe, expect, test } from "vitest"

import { configuredRules, fixturesDirectory, reportedRules } from "./reportsRule.js"

const configuresTypeScriptRules = async (fixture: string) =>
  (await configuredRules(fixture)).some((rule) => rule.startsWith("@typescript-eslint/"))

describe("TypeScript", () => {
  test.each([
    ["type declarations, annotations and generics in a .ts file", "syntax.ts"],
    ["type declarations, annotations and generics in a .tsx file", "Syntax.tsx"],
    ["a global type", "globalType.ts"],
    ["function overloads", "overloads.ts"],
    ["an import used only as a type", "typeOnlyImport.ts"],
  ])("accepts %s", async (_description, fixture) => {
    expect(await reportedRules(`typescript/${fixture}`)).toEqual([])
  })

  test("reports an explicit any", async () => {
    expect(await reportedRules("typescript/explicitAny.ts")).toEqual([
      "@typescript-eslint/no-explicit-any",
    ])
  })

  test("reports an unused variable once", async () => {
    expect(await reportedRules("typescript/unusedVariable.ts")).toEqual([
      "@typescript-eslint/no-unused-vars",
    ])
  })

  test("leaves its rules out of a CommonJS script that calls require", async () => {
    expect(await reportedRules("../scripts/build.cjs")).toEqual([])
    expect(await configuresTypeScriptRules("../scripts/build.cjs")).toBe(false)
    expect(await configuresTypeScriptRules("typescript/syntax.ts")).toBe(true)
  })

  // typescript-eslint notes the directory of every config file that uses it. Its parser stops when
  // there are several and none was chosen.
  test("parses two packages whose config files use typescript-eslint in one process", async () => {
    for (const name of ["web", "admin"]) {
      const eslint = new ESLint({ cwd: path.join(fixturesDirectory, "packages", name) })
      const results = await eslint.lintFiles(["src/**/*.ts"])

      expect(results.flatMap(({ messages }) => messages)).toEqual([])
    }
  })
})
