# Contributing to Agentic Scrum

Thank you for helping. This repository is part of [Cadence](https://github.com/cadence-garden)
and is licensed under Apache-2.0. Contributions are accepted under the same licence.

## Layout

- `packages/scrum-base/` holds the shared roles, Skills and process resources. Its
  [own page](packages/scrum-base/CONTRIBUTING.md) explains its inside. It is not published
  on its own: `scripts/embed-base.cjs` copies it to `scrum-base/` in each process package.
  Git ignores these copies; edit only the source.
- `packages/agentic-scrum/` holds the process with Sprints. Its
  [own page](packages/agentic-scrum/CONTRIBUTING.md) explains its inside.
- `packages/sprintless-scrum/` holds the process without Sprints. It is `private` and its
  release is refused until it has Flows of its own.
- `profession-parents.json` maps each library package to the roles that extend its
  template. `scripts/library-peers.cjs` compares it with the peers of both process packages.
- `scripts/` holds the checks of the whole repository, `tests/` the tests of the
  packages together.

## Build and test

Use Node.js 22 and Python 3, with a matching checkout of
[Cadence Assistants](https://github.com/cadence-garden/assistants) beside this one, in a
folder called `assistants`. In a clean checkout, at the top of the repository:

```
npm run build                                       # generated parts and the copies of Scrum Base
node ../assistants/scripts/ci-prepare.cjs --scrum   # install the packed sources for the tests
npm test                                            # all package tests, parent pins, inheritance
```

The second command makes the link `node_modules` and stops if it is there. The tests load the
other packages from that packed installation. After a change in one of them, remove the link and
run the command again. After a change in Scrum Base, `npm run build` is enough.

CI checks identity, licences, checksums and the packed content and runs these tests on every
pull request. On Windows it runs them too, and on both systems the smoke tests of the installed
Scrum team; it also rehearses a release into a registry on the runner, where nothing is
published. A pull request leaves out what its changes do not touch and names it on the page of
the run; `main` runs everything. See `.github/workflows/ci.yml` and `scripts/ci-plan.cjs`.

A change that needs both repositories uses one branch name in both, a fresh one for each change.
`scripts/pick-pair.cjs` then tests the two branches together. Cadence Assistants merges first,
this repository right after; keep a merged branch until the other side is merged too.

## Work with the Gardener

`npm ci` at the top installs the released Gardener for work in this repository. It is not the code
under test. The tests above need a clean checkout: run them in a second one, or leave them to CI.

## Conventions

- English only. No machine-specific paths, credentials or tokens in any file.
- Shipped files carry no references to external trackers; name Skills, roles and
  presets by their ids instead. A test enforces this.
- Role pins (`extends.revision`) must stay current: when a parent role changes, its
  children are re-pinned in the same release.
- Each process package has its own version and its own release tag, such as
  `agentic-scrum-v0.2.0`. Releases are published from CI with npm trusted publishing and
  provenance. The library packages and Gardener it names as peers are released first.
- The version stands in `package.json` and in the install lines of the README; a test
  compares them.
