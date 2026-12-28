# Agentic Scrum

A full Scrum team of AI assistants, part of [Cadence](https://github.com/cadence-garden):
Product Owner, Senior Developer, Architect, QA, Scrum Master, Refinement Coordinator,
Process Gardener and the Scrum Gardener layer for [Gardener](https://github.com/cadence-garden/gardener).

## Gardener

Gardener is your main assistant. You work through it: it is the intermediary, the owner of the
outcome, and the one you trust with every change AI makes in your project. Install it and ask
it what it can do. With Agentic Scrum installed, Gardener coordinates the Scrum team for
you.

## Install

Start with Agentic Scrum in one step:

```
npx -y @cadence-garden/gardener@0.1.12 prepare --dest my-garden --create --plant 0.1.16 --plant-package @cadence-garden/agentic-scrum --install
cd my-garden
npx cadence-gardener bootstrap
npx cadence-gardener doctor
npx cadence-gardener role product-owner
```

Or start with the Gardener alone and add Agentic Scrum later:

```
npx -y @cadence-garden/gardener@0.1.12 prepare --dest my-garden --create --install
cd my-garden
npx cadence-gardener doctor
npx cadence-gardener add agentic-scrum
npx cadence-gardener add agentic-scrum --yes
npx cadence-gardener bootstrap
npx cadence-gardener doctor
```

`prepare` creates the `my-garden` folder with its `package.json` and `AGENTS.md`, and
installs the packages. Without `--plant` it makes a Gardener-only garden pinned to that
Gardener version. Gardener can talk to you there right away: ask it to install Agentic
Scrum and it runs `add` with its consent step, or run the commands yourself. `bootstrap`
needs a process Plant, so in that path it runs after `add`.
`bootstrap` sets the project up for Gardener, and `doctor` checks it.
`add` first shows what it would download and installs only when you run it again with
`--yes`. Then open the folder with your AI coding assistant and talk to Gardener.

Scrum Core and the Assistant Base are installed with it. No registry token or private
package is needed.

## Testing

`npm test` runs this package's tests, and `tests/smoke/` runs the installed assistants in a
garden built from the packed tarballs, with every git, gh and npm call recorded and none
executed.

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
  private-terms list format.
- **Command line:** the `cadence-gardener` commands and their options.

Everything else, including the wording of assistant instructions and internal file
layout, may change in any release.

**How a plant fits with the Gardener.** A plant such as this one declares the Gardener
and the Assistant Base as peer dependencies, never as its own dependencies, so a garden
always has exactly one copy of each. The range goes from the oldest release the plant
works with to the last minor version it was tested with (for example `>=0.1.8 <0.4.0`).
Under the compatibility rule above, a Gardener or Assistant Base patch needs no plant
re-release, while a minor version that is not tested yet stops the install with a peer
conflict instead of silently nesting a second copy.
`npx cadence-gardener doctor` reports any second copy or out-of-range version and names
the command that fixes it.

## Licence

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). If you pass it on, keep both files.
