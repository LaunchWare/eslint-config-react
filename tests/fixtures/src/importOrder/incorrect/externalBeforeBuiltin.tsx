import globals from "globals"

import path from "node:path"

export const externalBeforeBuiltin = [globals, path]
