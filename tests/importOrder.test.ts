import { readdirSync } from "node:fs"
import path from "node:path"

import { describe, expect, test } from "vitest"

import { reportsRule, sourceDirectory } from "./reportsRule.js"

const fixturesIn = (directory: string) =>
  readdirSync(path.join(sourceDirectory, directory))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(directory, file))

describe("import order", () => {
  test.each(fixturesIn("importOrder/correct"))("accepts %s", async (fixture) => {
    expect(await reportsRule(fixture, "import-x/order")).toBe(false)
  })

  test.each(fixturesIn("importOrder/incorrect"))("reports %s", async (fixture) => {
    expect(await reportsRule(fixture, "import-x/order")).toBe(true)
  })
})
