import { describe, expect, test } from "vitest"

import { reportsRule } from "./reportsRule.js"

// The import cycle and the default imports go through a JavaScript module, because the import
// plugin does not look inside TypeScript modules.
describe("relaxed rules", () => {
  test.each([
    ["variable shadowing", "shadowing.tsx", "no-shadow"],
    ["use before definition", "useBeforeDefine.tsx", "no-use-before-define"],
    ["names with outer underscores", "underscores.tsx", "no-underscore-dangle"],
    ["statements with semicolons", "withSemicolons.tsx", "semi"],
    ["statements without semicolons", "withoutSemicolons.tsx", "semi"],
    ["components without prop-types", "PropTypes.tsx", "react/prop-types"],
    ["JSX without importing React", "ReactNotImported.tsx", "react/react-in-jsx-scope"],
    ["spreading props", "SpreadProps.tsx", "react/jsx-props-no-spreading"],
    ["file extensions in imports", "importExtension.tsx", "import-x/extensions"],
    ["a single named export", "singleNamedExport.tsx", "import-x/prefer-default-export"],
    ["import cycles", "importCycle.tsx", "import-x/no-cycle"],
    [
      "a default import named like a named export",
      "defaultImportNamedAsExport.tsx",
      "import-x/no-named-as-default",
    ],
    [
      "a named export read through the default import",
      "namedExportThroughDefault.tsx",
      "import-x/no-named-as-default-member",
    ],
  ])("allows %s", async (_description, fixture, rule) => {
    expect(await reportsRule(`relaxedRules/${fixture}`, rule)).toBe(false)
  })
})
