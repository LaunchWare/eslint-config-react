# Releases are started by hand

| Status | accepted                                                       |
| :----- | :------------------------------------------------------------- |
| Date   | 2024-09-13                                                     |
| Change | none (recorded at onboarding from git history, commit 2e07084) |

## Context

The first release workflow, from August 2023, ran when someone published a GitHub release, and then published the package to npm. The version lived in two places that had to agree: the release tag and `package.json`.

## Decision

A maintainer starts the release workflow by hand. The workflow builds the package, publishes the version in `package.json` to npm, and creates the matching `v<version>` GitHub release and tag.

The history gives no reason for the change.

## Alternatives Considered

- **Publish when a GitHub release is created:** used until 0.0.3 and replaced by this workflow. No reason is recorded.

## Consequences

- `package.json` decides the version. The tag follows from it.
- Merging to `main` publishes nothing. A release needs a version bump and then a manual run.
