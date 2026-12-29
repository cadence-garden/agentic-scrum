# Contributing to Agentic Scrum

Thank you for helping. This package lives in `packages/agentic-scrum` of the Agentic Scrum
repository, part of [Cadence](https://github.com/cadence-garden), and is licensed under Apache-2.0. Contributions are accepted under the same licence.

## Layout

- `payload/` holds the assistant content: roles (`agents/`), skills, docs and
  scripts. It is the source; edit it directly.
- `package-manifest.json` holds the catalog (roles, capabilities, contextual modules)
  and the sha256 of every payload file. The catalog is edited by hand. The file list is
  generated.
- The Scrum Gardener layer (`payload/agents/scrum-gardener/`) extends Process Gardener
  from Scrum Base, which extends the Gardener role from `@cadence-garden/gardener`.

- `scrum-base/` is a copy of `packages/scrum-base`, made by `npm run build` at the top of the
  repository. Git ignores it; edit only the source.

## Build and test

Run these in the folder of the package:

```
npm run build   # regenerate the generated parts (manifest file hashes)
npm test        # needs the copy of Scrum Base; distribution, packaging and package tests
npm pack        # the exact tarball that is published
```

CI tests all packages of the repository on every pull request, installs the packed files into a fresh project
without a registry token and checks that they work together. The workflow is
`.github/workflows/ci.yml` at the top of the repository.

The deterministic smoke tests live in `tests/smoke/`.

## Conventions

- English only. No machine-specific paths, credentials or tokens in any file.
- Shipped files carry no references to external trackers; name Skills, roles and
  presets by their ids instead. A test enforces this.
- Role pins (`extends.revision`) must stay current: when a parent role changes, its
  children are re-pinned in the same release.
- Releases are published from CI with npm trusted publishing and provenance.
