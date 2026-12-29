---
name: delivery-dev-bug-investigate
description: Investigate one Bug that a caller delivers, read-only, and return a source-linked findings comment (framing, likely cause with file:line evidence, minimal fix proposal, observable consequences) that Senior Developer composes and Publisher posts on the Bug.
---

# Bug investigation

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Give the owner of a Bug fix enough evidence to pick a fix without guessing. For exactly one Bug that the caller has already chosen, Senior Developer frames the case, reads the relevant code on the branch the linked changes target and writes one findings comment: likely cause or labelled hypothesis, file:line evidence, a minimal fix proposal, the context used and any gaps. The work is read-only toward tracker and code: no code edits, commits, pull requests, status moves or body edits. Findings live in a comment, never in the Bug body, which stays QA-authored. Implementing the fix is a separate, gated Skill: [Ship a Story](../delivery-dev-story-ship/SKILL.md). Picking which Bug to look at (assignee, queue, priority) is the caller's job ([Patterns 04 · Skill does only its job](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/04-skill-does-only-its-job.md)).

**Executor.** Senior Developer owns the analysis and the comment. For UI scope it may ask Frontend Developer for framing; the comment remains Senior Developer's.

## Who calls it

Only Assistants call this Skill; Flow reaches it through QA or through Senior Developer taking the Bug into Delivery. A manual request from the owner reaches Senior Developer through the Gardener and is recorded as provenance.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer, `bug-investigate-direct-v1` (published in the Request contract) | A named Bug the owner or Senior Developer wants investigated, including the Delivery case of Resolve Bugs | Bug, `trigger` (`named-bug` or `delivery`), referenced issues or PRs, repository bindings, bounds, provenance | The immediate caller |
| QA running File a bug step 6, `bug-dev-investigation-v1` | A freshly filed Bug needs a developer look | Filed Bug, `trigger: named-bug`, referenced items, bindings | QA, which folds the observable consequences into the report. Preset not yet published on (caller-side gap) |
| Pending: `operations-assistant-request-process` | An `@assistant` request comment on a Bug | Bug, `trigger: assistant_request`, `request_comment_id`, optional referenced items | No Skill issue yet |

## Inputs and prerequisites

One filled [ticket.md](ticket.md) for one Bug. Required: `bug_ref`, `trigger` (`delivery`, `named-bug` or `assistant_request`), `repository_bindings` (default and release implementation repositories with their checkouts, `bug_investigation.source_roots`), `comment_binding`, `bounds` (time or read limit, attempt cap, fallback owner), `return_destination`, `provenance`; `request_comment_id` only for `assistant_request`. Optional: `referenced_issues`, `original_report_ref`. The caller already chose the Bug; this Skill checks integrity only.

## Procedure

1. **Check the card.** It is complete; exactly one Bug is delivered; the Bug exists, is readable, is of type Bug and carries a report; no other run holds it; for `assistant_request` the request comment exists. Otherwise return the card untouched as `invalid_input:<reason>` (`not_found`, `not_a_bug`, `no_report`, `claimed`, `missing_request_comment`). No assignee, queue or priority filter runs here.
2. **Read the case.** The Bug's title, body, labels, reproduction steps and environment, plus its whole comment thread with any human context.
3. **Frame before reading code.** From report and thread only, answer and mark each unknown: which surface and repository-map area; environment and version; reproducible as written or not; data, permission, configuration or code; client or server side; recent merges or releases in that area. UI scope may pull in Frontend framing through Senior Developer.
4. **Load context selectively.** Start from the implementation repository's knowledge index, then open just the area pages that the framing points to; use only reference-shelf entries whose `use_when` matches (own shelf first, then shared). A needed reference that is missing becomes a stated gap, never a guess.
5. **Load linked items.** For each referenced issue or PR, read it and note its `baseRefName`; investigate that base branch in the checkout bound to it. For a merged PR, read its diff.
6. **Analyse.** Trace the failing path on that branch: compare what the failing path expects with what the code actually does, and compare with a sibling path that already works. End the analysis once evidence proves the cause, once access or a required reference is exhausted, or at the card's bound, and record which of the three applied.
7. **Draft.** Compose the comment from the [investigation comment shape](#investigation-comment-shape): cause (a claim without evidence is labelled a hypothesis), file:line evidence, secondary findings, minimal fix (not implemented), context used, gaps, and observable consequences stated as behaviour.
8. **Publish once.** Check the thread for an earlier investigation comment from this request and reconcile with it. Hand the composed comment, target Bug, dedupe key and authority to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) through Senior Developer's Other writes route; Publisher chooses the path and returns the link and read-back. Include the done-marker only when answering a `request_comment_id`.
9. **Return** the OUT to the caller. No status transitions.

```mermaid
flowchart TD
  A["Senior Developer receives one filled card"] --> B{"Card complete and Bug valid?"}
  B -->|No| X["invalid_input, card untouched"]
  B -->|Yes| C["Read Bug and whole thread"]
  C --> D["Frame the case before code"]
  D --> E["Map area, matching references, linked PRs on their base branch"]
  E --> F["Analyse until cause shown, access out or bound reached"]
  F --> G["Draft findings comment"]
  G --> H{"Publisher posted and read back?"}
  H -->|Yes| Z["Return link, findings and consequences"]
  H -->|"No binding"| P["partial: drafted comment outstanding"]
```

### Investigation comment shape

Heading `Assistant · Bug investigation`, then: the request in one line and the Skill ID; a one- or two-sentence verdict on whether the Bug still holds; a framing table (area, environment, reproducibility, data/permission/configuration/code, client/server, recent changes); root cause; an evidence table (area, `file:line`, finding, prior-fix gap when relevant); numbered minimal fix steps; context used (map documents, shelf references and what each gave, gaps); observable consequences for QA; secondary notes; next human steps. For an `@assistant` request only, end with `<!-- cadence-assistant:done:{request_comment_id} -->` using the comment's node id.

## Result / OUT

| Status | Meaning |
| --- | --- |
| `investigated` | Comment posted and read back; cause shown or hypothesis labelled |
| `partial` | Analysis stopped early (`access_exhausted`, `reference_missing`, `bound_reached`) or the comment could not be published; drafted text returned as outstanding |
| `blocked` | A required binding or authority is missing; nothing posted |
| `invalid_input:<reason>` | Card or Bug failed the integrity check; untouched |

Every OUT carries `comment_ref` (or null with the drafted text), `root_cause`, `evidence[]`, `recommended_fix[]`, `observable_consequences[]`, `context_used`, `gaps` and `stop_reason` (`cause_shown`, `access_exhausted`, `reference_missing`, `bound_reached`). No comment link is ever invented.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| The findings comment | Publisher, composed by Senior Developer (Other writes row of the Senior Developer definition) |
| UI framing (optional) | Frontend Developer through Senior Developer; internal contribution, no separate ticket |
| Observable consequences for the report | QA, returned in OUT |
| Implementing the fix | [Ship a Story](../delivery-dev-story-ship/SKILL.md), only by a separate, gated request |

## Stops and recovery

- A missing binding, authority or finite bound blocks this Bug only.
- Before posting, reconcile any existing investigation comment; never post a second one while the first outcome is unknown.
- On interruption keep the draft and checkpoint; resume from the observed thread state.
- A duplicate request returns the saved disposition and repeats nothing.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | Exactly one Bug per card |
| Budget | Time or read limit, attempt cap and fallback owner from the card; unset limits block dispatch |
| Readiness | Authored contract only; repository bindings unverified, `operations-assistant-request-process` has no Skill issue, no pinned evaluation |

