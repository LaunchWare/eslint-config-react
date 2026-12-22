import { afterAll, beforeAll, describe, expect, test, vi } from "vitest"

import { fixturesDirectory, reportsRule } from "./reportsRule.js"

// TypeScript accepts these imports, and the import plugin only does when it finds esModuleInterop.
// For a JavaScript file it looks in the process's working directory, and this repository's own
// tsconfig.json sets that option. It looks once per process, so these tests have a file of their own.
describe("default imports", () => {
  beforeAll(() => {
    vi.spyOn(process, "cwd").mockReturnValue(fixturesDirectory)
  })

  afterAll(() => {
    vi.restoreAllMocks()
  })

  test.each(["defaultFromExportEquals.tsx", "defaultFromExportEquals.js"])(
    "accepts a default import from a module that uses export = in %s",
    async (fixture) => {
      expect(await reportsRule(`importResolution/${fixture}`, "import-x/default")).toBe(false)
    },
  )
})
