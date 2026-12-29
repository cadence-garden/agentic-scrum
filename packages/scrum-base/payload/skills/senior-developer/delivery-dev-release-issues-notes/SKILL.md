---
name: delivery-dev-release-issues-notes
description: After a release is published, trace its pull requests to the linked issues in the caller's scope and have Publisher post one "Released in <tag>" comment plus the advisory attention mark on each issue not yet noted, returning a run summary to the caller.
---

# Release issue notes

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Let every shipped Story and Bug show the release it went out in, so nobody has to trace pull requests by hand. For one published release, Senior Developer finds the pull requests it lists, resolves the issues each one addresses, keeps those inside the caller's scope, skips any issue that already mentions this release and has Publisher post a one-line release comment and set Attention 🟡 on the rest ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)). Comments only: no status transitions, no body edits. The issue scope (assignee, types) and the authority to post come from the caller ([Patterns 04 · Skill does only its job](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/04-skill-does-only-its-job.md)); the Skill applies them and never widens them.

**Executor.** Senior Developer resolves release, pull request and issue identities and owns the comments. The legacy command `/release-issues-notes [tag]` survives only as a manual request through the Gardener; there is no separate alias Skill.

## Who calls it

A Flow or an Assistant may call it; any other authorized Assistant uses the same card. A manual request from the owner reaches Senior Developer through the Gardener and is recorded as provenance.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Flow Delivery · Release, `release-issue-notes.flow.667.entry.v1` | After a release is published | Release, tracker repositories, issue scope, post authorization, bindings, bounds | The Flow |
| Senior Developer, `release-issue-notes-direct-v1` (published in the Request contract) | Direct request, including a manual one (tag, or `latest` when none is given) | Release; default scope assignee `@me`, Story and Bug; the owner's explicit authorization; provenance | The immediate caller |

Pull requests carrying `Addresses:` lines come from [Ship a Story](../delivery-dev-story-ship/SKILL.md); drafting the release notes themselves is upstream and not part of this Skill.

## Inputs and prerequisites

One filled [ticket.md](ticket.md) for one release. Required: `release_ref` (release repository plus tag, `latest` or full release URL; never a bare number), `tracker_repositories` (with any confirmed cross-repository binding), `issue_scope` (assignee filter, included types, exclusions), `post_authorization` (explicit; replaces any interactive confirmation), `comment_binding`, `attention_binding`, `bounds`, `return_destination`, `provenance`.

## Procedure

1. **Check the card.** It is complete; exactly one release is named and exists; the release and tracker repositories are readable; `issue_scope` and `post_authorization` are present. Otherwise return `blocked` or `invalid_input:<reason>`: `release_not_found` (with the most recent releases listed), `repository_ambiguous`, `scope_missing`. A repository is never inferred from a tag or a bare number.
2. **List the pull requests.** From the release body, record each as `{repository, number, url}`. A bare number belongs to the release repository. If none are found, report that and stop.
3. **Resolve issues per pull request.** Use the provider's closing references first, then explicit `Addresses:`, `Resolves:` and `Closes:` URLs. A relative `#n` belongs to the pull request's repository unless a confirmed cross-repository binding says otherwise. Deduplicate on repository plus number. Anything that cannot be resolved is reported as an ambiguity, never guessed.
4. **Apply `issue_scope`.** Open and closed issues both count. Types resolve through the deployment's Type field or configured label mapping (default: Story/feature and Bug in, Chore and Spike out). A missing or conflicting type binding is a gap, not an empty result.
5. **Skip already-noted issues.** Read each issue's full comment thread (all pages). Skip only when a comment already cites the same canonical release URL and tag; a display tag alone does not count. A failed or incomplete read blocks that issue.
6. **Publish.** For each remaining issue, compose the comment `Released in [<tag>](<release URL>)`, where the tag is the release name or tag as published, and hand it to Publisher through Senior Developer's Other writes route. After the comment reads back, hand Publisher the Attention 🟡 value for that issue. Reconcile any uncertain publication before a retry; never post twice.
7. **Return** the run summary.

```mermaid
flowchart TD
  A["Receive card: release, scope, authorization"] --> B{"Card complete and release readable?"}
  B -->|No| X["blocked or invalid_input"]
  B -->|Yes| C["List pull requests from the release body"]
  C --> D["Resolve linked issues; deduplicate"]
  D --> E["Apply caller scope"]
  E --> F{"Release already cited on the issue?"}
  F -->|Yes| S["Skip as duplicate"]
  F -->|No| G["Publisher posts comment, then the advisory attention mark"]
  S --> Z["Return run summary"]
  G --> Z
```

## Result / OUT

| Status | Meaning |
| --- | --- |
| `complete` | Every in-scope issue commented or skipped with a reason |
| `partial` | Some issues blocked (failed read, uncertain write, missing binding); drafted comments returned as outstanding |
| `blocked` | Scope, authorization or a binding is missing; nothing posted |
| `invalid_input:<reason>` | Release or repository could not be identified |

The summary carries the canonical release URL and display tag; counts (pull requests scanned, issues linked, in scope, commented, skipped as duplicate, skipped by scope); `commented[]` with issue, pull requests, comment link and Attention receipt; `skipped[]` and `ambiguities[]` with reasons; and `partial_effects`. No link or receipt is invented.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Release comment, then Attention 🟡 | Publisher, composed by Senior Developer (Other writes row of the Senior Developer definition) |
| Reviewing flagged issues and clearing Attention | The caller or the issue's owner; outside this Skill |

## Stops and recovery

- A missing binding, authorization or finite bound stops the dependent issues only.
- Before any retry, reconcile the same issue and release through complete reads.
- On interruption keep the per-issue checkpoint and resume from the observed threads; a duplicate request returns the saved summary.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | drafting |
| Batch | One release per card; every in-scope issue it links |
| Budget | Scope, authority, bounds and fallback owner from the card |
| Readiness | Authored contract only; tracker Type binding unverified, no pinned evaluation |

