import { execFile } from "node:child_process"
import { cp, mkdir, mkdtemp, readFile, readdir, rm } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { promisify } from "node:util"

import { afterAll, beforeAll, describe, expect, test } from "vitest"

const run = promisify(execFile)

const repositoryDirectory = path.join(import.meta.dirname, "../..")

// `pnpm test:install` passes its own settings to child processes through npm_ variables. A
// project that installs the package would not have them.
const env = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !name.toLowerCase().startsWith("npm_")),
)

// Both commands fail when an installed version does not meet a peer dependency's range. Only pnpm
// also fails when a peer dependency is missing: npm installs it without saying so. The pnpm installs
// are therefore the ones that catch a package the README does not name.
const installCommands = {
  npm: ["install", "--save-dev", "--strict-peer-deps", "--no-audit", "--no-fund"],
  pnpm: [
    "add",
    "--save-dev",
    "--config.strict-peer-dependencies=true",
    "--config.auto-install-peers=false",
  ],
}

let workDirectory: string
let tarball: string

beforeAll(async () => {
  workDirectory = await mkdtemp(path.join(os.tmpdir(), "eslint-config-react-install-"))
  const packDirectory = path.join(workDirectory, "pack")
  await mkdir(packDirectory)
  await run("pnpm", ["pack", "--pack-destination", packDirectory], { cwd: repositoryDirectory })
  tarball = path.join(packDirectory, (await readdir(packDirectory))[0])
})

afterAll(async () => {
  await rm(workDirectory, { recursive: true, force: true })
})

const installedVersion = async (project: string, name: string) =>
  JSON.parse(await readFile(path.join(project, "node_modules", name, "package.json"), "utf8")).version

/** The rules ESLint's own command line reports for each file, by file name. */
const lint = async (project: string) => {
  const eslint = path.join(project, "node_modules/eslint/bin/eslint.js")
  const { stdout } = await run(process.execPath, [eslint, "--format", "json", "src"], {
    cwd: project,
    env,
  }).catch((error) => {
    // ESLint exits with 1 when it reports an error, and with 2 when it cannot run.
    if (error.code === 1) return error
    throw error
  })

  const results: { filePath: string; messages: { ruleId: string | null }[] }[] = JSON.parse(stdout)
  return Object.fromEntries(
    results.map(({ filePath, messages }) => [
      path.basename(filePath),
      messages.map(({ ruleId }) => ruleId).sort(),
    ]),
  )
}

describe.concurrent("installation", () => {
  test.each([
    { manager: "npm", eslint: "9.7.0", typescript: "~5.6.0" },
    { manager: "pnpm", eslint: "9.7.0", typescript: "~5.6.0" },
    { manager: "npm", eslint: "^9.7.0", typescript: "~6.0.0" },
    { manager: "pnpm", eslint: "^9.7.0", typescript: "~6.0.0" },
  ] as const)(
    "installs and lints with $manager, ESLint $eslint and TypeScript $typescript",
    async ({ manager, eslint, typescript }) => {
      const project = path.join(workDirectory, `${manager}-typescript-${typescript.slice(1)}`)
      await cp(path.join(import.meta.dirname, "project"), project, { recursive: true })

      await run(
        manager,
        [...installCommands[manager], tarball, `eslint@${eslint}`, `typescript@${typescript}`],
        { cwd: project, env },
      )

      expect(await installedVersion(project, "eslint")).toMatch(eslint === "9.7.0" ? "9.7.0" : /^9\./)
      expect(await installedVersion(project, "typescript")).toMatch(typescript.slice(1, 4))
      expect(await lint(project)).toEqual({
        "Accepted.tsx": [],
        "Reported.tsx": ["@typescript-eslint/no-explicit-any", "jsx-a11y/alt-text"],
        "greeting.ts": [],
      })
    },
    120_000,
  )
})
