# Contributing to Scrum Base

Thank you for helping. Scrum Base lives in `packages/scrum-base` of the Agentic Scrum
repository, part of [Cadence](https://github.com/cadence-garden), and is licensed under Apache-2.0. Contributions are accepted under the same licence.

## Layout

- `payload/` holds the assistant content: roles (`agents/`), skills, docs and
  scripts. It is the source; edit it directly.
- `package-manifest.json` holds the catalog (roles, capabilities, contextual modules)
  and the sha256 of every payload file. The catalog is edited by hand. The file list is
  generated.
- `payload/scripts/` holds the deterministic helpers the skills call. They load shared
  contracts from `@cadence-garden/assistant-base`.

## Build and test

Run these in the folder of the package:

```
npm run build   # regenerate the generated parts (manifest file hashes)
npm test        # distribution, packaging and package tests
```

CI tests all packages of the repository on every pull request, installs the packed files into a fresh project
without a registry token and checks that they work together. The workflow is
`.github/workflows/ci.yml` at the top of the repository.

## Conventions

- English only. No machine-specific paths, credentials or tokens in any file.
- Shipped files carry no references to external trackers; name Skills, roles and
  presets by their ids instead. A test enforces this.
- Role pins (`extends.revision`) must stay current: when a parent role changes, its
  children are re-pinned in the same release.
- Scrum Base has no release of its own. After a change, run `npm run build` at the top of the
  repository: it copies the source into each process package. A process that ships the change
  gets a new version.
