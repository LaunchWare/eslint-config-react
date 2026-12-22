# Releases use npm trusted publishing

| Status | proposed   |
| :----- | :--------- |
| Date   | 2026-12-22 |
| Change | `v0.3.0`   |

## Context

The release workflow signed in to npm with a token stored as a repository secret in May 2025. npm removed its older, classic tokens in November 2025. Its documentation says that publishing directly with the newer granular tokens, when they bypass two-factor authentication, ends in January 2027.

## Decision

The release workflow publishes through npm's trusted publishing. npm accepts a release because GitHub vouches for the workflow that sends it, and no npm token is stored. pnpm packs the package, and `npm publish` uploads that file.

The workflow publishes from a job of its own, which does not install or run this package's dependencies. Only that job can ask GitHub for the identity that npm accepts.

## Alternatives Considered

- **Store a new granular token:** ruled out because it would stop working within weeks, and because a stored token can leak or expire.
- **Publish with `pnpm publish`:** ruled out because npm's documentation describes trusted publishing only for its own command line tool.
- **Test and publish in one job:** ruled out because any package the tests run could then publish under this package's name.

## Consequences

- There is no npm secret to rotate or leak.
- The package's settings on npm name this repository and `release.yml`. Renaming either one stops releases until the settings are changed.
- Anyone who can run the release workflow can publish the package.
- The release workflow needs a Node version that includes npm 11.5.1 or later, so it runs on a newer Node than the oldest one the package supports.
