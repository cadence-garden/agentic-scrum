# Scrum Base

Shared Scrum roles and skills (Product Owner, Senior Developer, Architect, QA,
Refinement Coordinator, Process Gardener and their helpers). Part of
[Cadence](https://github.com/cadence-garden).

It is not published on its own. Each process package of this repository carries its own
copy of it, made by `npm run build` at the top of the repository.

## Public interface and compatibility

These parts of Cadence are a stable public interface. They follow semantic versioning.
Until 1.0, a breaking change comes only in a new minor version (0.x → 0.y) and always
with a migration (`npx cadence-gardener migrate`); from 1.0 on, only in a new major
version.

- **Garden settings:** the `cadence` section of the garden's `package.json`, plus the
  Gardener settings file `.cadence/custom/gardener/settings.json` (operating mode and
  usage guard, from 0.1.6). Custom modes live in
  `.cadence/custom/gardener/modes/<id>.json`. The garden's own extension catalog is
  `.cadence/custom/gardener/extensions.json` (from 0.1.12).
- **Operating modes:** `accountable`, and custom modes that build on it through
  `extends` (from 0.1.6).
- **Publisher formats:** the Publisher request, publication package and binding
  formats, and the files under `.cadence/publisher/`: the bindings and the
  format of its list of terms.
- **Command line:** the `cadence-gardener` commands and their options.

Everything else, including the wording of assistant instructions and internal file
layout, may change in any release.

**How a plant fits with the Gardener.** A plant such as this one declares the Gardener,
the Assistant Base and the profession templates it uses as peer dependencies, never as its own dependencies, so a garden
always has exactly one copy of each. The range goes from the oldest release the plant
works with to the last minor version it was tested with. The exact ranges stand under
`peerDependencies` in `package.json`.
Under the compatibility rule above, a Gardener or Assistant Base patch needs no plant
re-release, while a minor version that is not tested yet stops the install with a peer
conflict instead of silently nesting a second copy.
`npx cadence-gardener doctor` reports any second copy or out-of-range version and names
the command that fixes it.

## Licence

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
