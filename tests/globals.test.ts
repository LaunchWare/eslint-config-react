import { describe, expect, test } from "vitest"

import { reportsRule } from "./reportsRule.js"

describe("globals in JavaScript files", () => {
  test.each(["build.js", "build.mjs", "build.cjs"])(
    "accepts Node's globals in %s",
    async (script) => {
      expect(await reportsRule(`../scripts/${script}`, "no-undef")).toBe(false)
    },
  )
})
