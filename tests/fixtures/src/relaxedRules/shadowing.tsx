const label = "outer"

export const shadowing = ["inner"].map((label) => label).concat(label)
