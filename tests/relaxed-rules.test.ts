import { describe, expect, test } from "vitest"

import { lintFixture } from "./lint-fixture.js"

// The import cycle and the default imports go through a JavaScript module, because the import
// plugin does not look inside TypeScript modules.
describe("relaxed rules", () => {
  test.each([
    ["variable shadowing", "shadowing.tsx", "no-shadow"],
    ["use before definition", "use-before-define.tsx", "no-use-before-define"],
    ["names with outer underscores", "underscores.tsx", "no-underscore-dangle"],
    ["statements with semicolons", "with-semicolons.tsx", "semi"],
    ["statements without semicolons", "without-semicolons.tsx", "semi"],
    ["components without prop-types", "prop-types.tsx", "react/prop-types"],
    ["JSX without importing React", "react-not-imported.tsx", "react/react-in-jsx-scope"],
    ["spreading props", "spread-props.tsx", "react/jsx-props-no-spreading"],
    ["file extensions in imports", "import-extension.tsx", "import/extensions"],
    ["a single named export", "single-named-export.tsx", "import/prefer-default-export"],
    ["import cycles", "import-cycle.tsx", "import/no-cycle"],
    [
      "a default import named like a named export",
      "default-import-named-as-export.tsx",
      "import/no-named-as-default",
    ],
    [
      "a named export read through the default import",
      "named-export-through-default.tsx",
      "import/no-named-as-default-member",
    ],
  ])("allows %s", async (_description, fixture, rule) => {
    expect(await lintFixture(`relaxed-rules/${fixture}`)).not.toContain(rule)
  })
})
