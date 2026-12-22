// The shape of React's types: an import, and an `export =` of a namespace.
import { greeting } from "./greeting"

declare namespace shout {
  const loud: typeof greeting
}

export = shout
