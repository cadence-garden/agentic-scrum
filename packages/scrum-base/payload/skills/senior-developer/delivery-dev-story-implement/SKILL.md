---
name: delivery-dev-story-implement
description: Senior Developer's internal helper that makes one admitted change, a recorded verification repair or requested review corrections in the local checkout, adds the needed tests and runs lint/fix then format, returning an uncommitted result to the calling delivery Skill.
---

# Implement scoped change

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Change code, tests and documentation in a local working tree so that one admitted scope is met, then hand the uncommitted result back. Three cases share the procedure: first implementation (`development-ship`), a repair after a failed verification step (`verification-repair`) and corrections asked for by Peer Review (`review-response`). This Skill never commits, pushes, opens a PR or moves a status; the caller does those steps. It keeps unrelated work in the tree untouched and respects any configured mirrored-tree rule.

Before coding it loads the shared PR rules so that the evidence and rules revision are ready for Review the PR through [Story delivery](../delivery-dev-story-ship/SKILL.md).

**Executor.** Senior Developer. Internal helper; it has no standalone launch command.

## Who calls it

No Flow calls this helper. A manual request reaches Senior Developer through the Gardener, which records it as `provenance`.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Story delivery](../delivery-dev-story-ship/SKILL.md), `delivery-implement-v1` | Implementation, and repair after a failed verification step | Items, admission evidence, plan, Test Plan, source and comment versions, checkout (from the Story delivery request) | The suspended Story delivery checkpoint |
| Senior Developer running [PR Return response](../delivery-dev-pr-review-respond/SKILL.md), `delivery-implement-v1` with context `review-response` | Corrections requested by Peer Review | Findings, reviewed SHA, checkout (from the PR Return response request) | The suspended PR Return response checkpoint |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `context`, `items`, `plan`, `checkout`, `rules`, plus the request envelope's return destination and `provenance`. The checkout is the scoped branch in the configured base working tree. A plan review gate applies only when one was declared or requested. The caller's admission transition is not repeated, and a fresh-run skip is never applied to work the caller has started.

## Procedure

1. **Refresh sources.** Re-read the item and all of its comments in order. A material change since the plan goes through scope reconciliation; keep Dev and QA contributions and earlier fix evidence.
2. **Make the change.** Meet the full requirements. The plan is guidance: correct a wrong step or adapt to new facts within the requirements without asking again. In `verification-repair`, diagnose the recorded failed step first; in `review-response`, take each finding in turn. Follow repository conventions.
3. **Cover it.** Add the regression test a Bug needs, risk coverage for a Story, or the checks that apply; self-review against every requirement and scenario.
4. **Run checks one after another.** Run the repository's lint/fix and wait for it; fix what remains. Then run format and wait. Never run the two at the same time.
5. **Return.** Per target: source issues, repository, base, branch, local change fingerprint, coverage and check results. The caller next sends the change to [Pre-publication verification](../delivery-dev-pr-verify/SKILL.md); a repair comes back through the same full-plan loop.

```mermaid
flowchart TD
  A["Receive the implement card"] --> B["Refresh item and comments"]
  B --> C{"Context"}
  C -->|"development-ship"| D["Implement the full scope"]
  C -->|"verification-repair"| E["Diagnose the failed step and fix"]
  C -->|"review-response"| F["Address each finding"]
  D --> G["Add coverage; self-review"]
  E --> G
  F --> G
  G --> H["lint/fix, then format"]
  H --> Z["Return fingerprint, coverage, checks"]
```

## Result / OUT

`completed`, `partial`, `blocked` or `failed`. Per target the local change fingerprint with source issues, repository, base and branch; added or changed tests and documentation; lint/fix and format results. Nothing is committed or published.

## Handoffs to other owners

None. The helper makes no external write, so it never calls Publisher. Questions of scope or acceptance go back to the caller, which routes them; architectural choices are raised by Senior Developer with Architect. Colour, theme, typography, spacing or layout choices consult the same-owner [design tokens](../delivery-dev-design-tokens/SKILL.md) Skill through the caller's checkpoint.

## Stops and recovery

- Missing required fields, a dirty tree that cannot be separated from the scope, or unset limits block this call and return the precise gap.
- Work is local only: a rerun starts from the current working tree and keeps unrelated changes.
- A failed comment read is a coverage gap, never an empty comment list.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | One item or one repair per call |
| Budget | Supplied by the ticket; unset limits block dispatch |
| Readiness | Authored contract only; no pinned evaluation of this revision. Context `review-response` is defined here and in the PR Return response Skill but not in the pinned source. |

