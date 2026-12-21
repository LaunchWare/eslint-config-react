import { readdirSync } from "node:fs"
import path from "node:path"

import { describe, expect, test } from "vitest"

import { sourceDirectory, lintFixture } from "./lint-fixture.js"

const fixturesIn = (directory: string) =>
  readdirSync(path.join(sourceDirectory, directory))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(directory, file))

describe("import order", () => {
  test.each(fixturesIn("import-order/correct"))("accepts %s", async (fixture) => {
    expect(await lintFixture(fixture)).not.toContain("import/order")
  })

  test.each(fixturesIn("import-order/incorrect"))("reports %s", async (fixture) => {
    expect(await lintFixture(fixture)).toContain("import/order")
  })
})
