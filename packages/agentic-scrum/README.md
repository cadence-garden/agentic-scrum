# Agentic Scrum

A full Scrum team of AI assistants, part of [Cadence](https://github.com/cadence-garden):
Product Owner, Senior Developer, Architect, QA, Scrum Master, Refinement Coordinator,
Process Gardener and the Scrum Gardener layer for [Gardener](https://github.com/cadence-garden/assistants/tree/main/packages/gardener).

## Gardener

Gardener is your main assistant. You work through it: it is the intermediary, the owner of the
outcome, and the one you trust with every change AI makes in your project. Install it and ask
it what it can do. With Agentic Scrum installed, Gardener coordinates the Scrum team for
you.

## Install

Start with Agentic Scrum in one step:

```
npx -y @cadence-garden/gardener@latest prepare --dest my-garden --create --plant 0.4.0 --plant-package @cadence-garden/agentic-scrum --install
cd my-garden
npx cadence-gardener bootstrap
npx cadence-gardener doctor
npx cadence-gardener role product-owner
```

Or start with the Gardener alone and add Agentic Scrum later:

```
npx -y @cadence-garden/gardener@latest prepare --dest my-garden --create --install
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

The Assistant Base, the Publisher and the profession templates that the Scrum roles extend are
installed with it. No registry token is needed, and every package is public.

### Update from an earlier version

If a daily update has written exact versions into the `overrides` of your `package.json`, npm
stops the change with `EOVERRIDE`. Take these entries out first; your own entries stay:

```
npm pkg delete "overrides[@cadence-garden/agentic-scrum]" "overrides[@cadence-garden/assistant-base]" "overrides[@cadence-garden/gardener]" "overrides[@cadence-garden/publisher]" "overrides[@cadence-garden/architect]" "overrides[@cadence-garden/backend-dev]" "overrides[@cadence-garden/business-analyst]" "overrides[@cadence-garden/code-reviewer]" "overrides[@cadence-garden/developer]" "overrides[@cadence-garden/frontend-dev]" "overrides[@cadence-garden/product-manager]" "overrides[@cadence-garden/project-manager]" "overrides[@cadence-garden/qa-engineer]" "overrides[@cadence-garden/scrum-core]"
```

**From 0.2.0 or later,** install the four packages together, with their new versions. npm brings
the profession templates:

```
npm install --save-exact @cadence-garden/agentic-scrum@0.4.0 @cadence-garden/assistant-base@0.6.0 @cadence-garden/gardener@0.3.0 @cadence-garden/publisher@0.2.0
npx cadence-gardener doctor
```

**From 0.1,** remove the old process packages before these two commands, because they do not
accept the new Assistant Base; otherwise npm stops with `ERESOLVE` and changes nothing:

```
npm uninstall @cadence-garden/agentic-scrum @cadence-garden/scrum-core
```

The shared roles and Skills are now inside this package, so `@cadence-garden/scrum-core` is not
needed any more. If you have roles or rules of your own, search them for
`cadence-resource:@cadence-garden/scrum-core:...` and write
`cadence-resource:@cadence-garden/agentic-scrum/scrum-base:...` in its place; the part after the
last colon stays the same. An old address stops with "Unknown resource owner", or the role opens
with a dead link and no message.

### Go back to 0.3.0

Take the entries out of `overrides` as above. Then remove the new packages before you install the
old ones, or npm stops with `ERESOLVE`:

```
npm uninstall @cadence-garden/agentic-scrum @cadence-garden/publisher @cadence-garden/gardener @cadence-garden/assistant-base
npm install --save-exact @cadence-garden/agentic-scrum@0.3.0 @cadence-garden/assistant-base@0.5.1 @cadence-garden/gardener@0.2.3
npx cadence-gardener doctor
```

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
  format of its list of terms.
- **Command line:** the `cadence-gardener` commands and their options.

Everything else, including the wording of assistant instructions and internal file
layout, may change in any release.

**How a plant fits with the Gardener.** A plant such as this one declares the Gardener,
the Assistant Base, the Publisher and the profession templates it uses as peer dependencies, never as its own dependencies, so a garden
always has exactly one copy of each. The range goes from the oldest release the plant
works with to the last minor version it was tested with. The exact ranges stand under
`peerDependencies` in `package.json`.
Under the compatibility rule above, a Gardener or Assistant Base patch needs no plant
re-release, while a minor version that is not tested yet stops the install with a peer
conflict instead of silently nesting a second copy.
`npx cadence-gardener doctor` reports any second copy or out-of-range version and names
the command that fixes it.

## Licence

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). If you pass it on, keep both files.
