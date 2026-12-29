---
name: delivery-dev-release-line-port
description: Port one change from the default branch to one maintained release line by translating it into that line's older layout, verify it with tests in the line's own working tree, and have Publisher open the pull request against the release base.
---

# Release-line port

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

A maintained release line forked from the default branch at some earlier point and kept that older file layout. A cherry-pick across differing layouts can apply cleanly and still mean something else. This Skill carries one change to one line by re-expressing its behaviour in the line's own structure, proves it with the line's tests and hands the resulting pull request to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)). It ports only the original change: no redesign, no extra scope. Which change and which line are the caller's choice ([Patterns 04 · Skill does only its job](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/04-skill-does-only-its-job.md)). The method names no branch, repository or directory; those come from the `release_lines` and `layout_map` bindings.

**Executor.** Senior Developer, implementation compute. Branch, commits and test runs take place in the working tree bound to that line; the pull request is published through Publisher.

## Who calls it

Only Senior Developer calls this Skill; no Flow calls it directly. A manual request from the owner reaches Senior Developer through the Gardener and is recorded as provenance.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Ship a Story](../delivery-dev-story-ship/SKILL.md), preset `release-line-port-direct-v1` | The ship card names an explicit release target and the change is already shipped | Source change, release line, bindings, addressed item, PR binding | The suspended checkpoint |
| Senior Developer, `release-line-port-direct-v1` (published in the Request contract) | Direct port request, including a manual one | Source change, release line, bindings, addressed item, provenance | The immediate caller |

## Inputs and prerequisites

One filled [ticket.md](ticket.md) for one change and one line. Required: `source_change` (repository-qualified pull request on the default branch that is merged, or still open but already reviewed), `release_line` (unless exactly one line exists), `release_lines` binding (base branch, working tree and `branch_suffix` per line), `layout_map` binding (default-branch path → release-line path), `addressed_item`, `pr_binding`, `bounds`, `return_destination`, `provenance`.

## Procedure

1. **Check the card.** It is complete; the source change exists and is either merged or open with a completed review; the line is named or the only one; its working tree exists and has no local changes; both bindings resolve. Otherwise return `blocked` or `invalid_input:<reason>` (`source_not_ready`, `line_ambiguous`, `tree_dirty`, `binding_missing`).
2. **Understand the change.** Read the source diff and write down the behaviour it delivers, not only which lines moved.
3. **Prepare the line.** In the tree bound to the line, switch to the line's base branch and update it from the remote. Every git operation for the port stays in that tree, never in the default-branch checkout.
4. **Branch** as the source branch name followed by `release_lines.<line>.branch_suffix`, which keeps source and port easy to pair later.
5. **Translate, do not copy.** Map every path through `layout_map`. Where a path has no equivalent on the line, rebuild the same behaviour inside whatever structure the line offers. Where the two lines legitimately behave differently, keep the line's behaviour. No cherry-pick across differing layouts and no environment files the port did not need.
6. **Port the tests** with translated imports. Skip fixtures for artifacts the line does not have, and name every skip with its reason.
7. **Verify** by running, in the release tree, the tests that cover the ported change. A failure returns `partial` with the failing evidence; nothing is published.
8. **Publish the pull request.** Commit the port branch locally, then send Publisher publication requests through Senior Developer's Other writes route: the `branch.push` of the verified commit (never force) and the pull request (head, release base, PR template as format rules, and a body that links `source_change` and `addressed_item`). Publisher chooses its path and returns the link and read-back.
9. **Return** the OUT.

```mermaid
flowchart TD
  A["Receive card: source change, line, bindings"] --> B{"Source ready, line unique, tree clean, bindings resolve?"}
  B -->|No| X["blocked or invalid_input"]
  B -->|Yes| C["Read source diff; state its behaviour"]
  C --> D["Prepare the line's own tree; branch with suffix"]
  D --> E["Translate paths via layout_map; keep line behaviour"]
  E --> F["Port tests; name skips"]
  F --> G{"Tests pass in the release tree?"}
  G -->|No| Q["partial with failing evidence"]
  G -->|Yes| H["Commit locally; Publisher pushes and opens PR against release base; read back"]
  H --> Z["Return branch, PR and evidence"]
```

## Result / OUT

| Status | Meaning |
| --- | --- |
| `ported` | Branch pushed by Publisher, tests pass in the release tree, pull request read back |
| `partial` | Tests failed, or a push or PR binding is missing (committed or pushed branch and drafted body returned as outstanding) |
| `blocked` | A binding or authority is missing; no git effect |
| `invalid_input:<reason>` | Source not ready, line ambiguous, tree dirty |

Fields: `branch`, `pr_ref` (or null with the drafted body), `translations[]` (source path → line path, or the re-expressed behaviour), `skips[]` with reasons, `tests` (command and result in the release tree), `line_behaviour_kept`. No pull request link is invented.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Pull request against the release base | Publisher, composed by Senior Developer (Other writes row of the Senior Developer definition) |
| Review of the port pull request | The caller's review path (normally the one [Ship a Story](../delivery-dev-story-ship/SKILL.md) uses); outside this Skill |

## Stops and recovery

- Missing scope, binding or finite bound stops this port only.
- Before a retry, reconcile an existing port branch or pull request; never open a second pull request for the same port.
- On interruption keep the branch and checkpoint and resume from the observed tree and remote state; a duplicate request returns the saved result.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | One source change to one line per card |
| Budget | Bounds, permitted effects (branch, commits, one pull request), attempt cap and fallback owner from the card |
| Readiness | Authored contract only; `release_lines` and `layout_map` bindings unverified, no pinned evaluation |

