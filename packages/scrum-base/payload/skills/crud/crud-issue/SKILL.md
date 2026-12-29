---
name: crud-issue
description: "Create, update or read one work-item issue of a declared type from an exact caller-accepted payload: the crud-issue script checks the ticket against the type table and the target binding and plans the writes; Instance CRUD executes them for Publisher and verifies by read-back. The seventeen crud-issue-<type> IDs are aliases with the type fixed."
---

# crud-issue

Ticket: [ticket.md](ticket.md) · Executor: Instance CRUD under Publisher

Reference · Skill · Issue standard

One issue write of one logical type, as a specialization of crud-instance. Every deterministic step is the script [`crud-issue.cjs`](../../../scripts/scrum/crud-issue.cjs); the executor only runs the planned tool calls and returns the script's verdict. The type rules are the [type table](../../../schemas/issue-types.json) (source: Work item structure). Provider identities (Issue Type options, fields, auto-add, existing labels) come only from the deployment's target binding. Content, authority and readiness stay with the caller.

**Invoked by:** Publisher for an authorized issue write, directly or as one step of publication-execute ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)). Callers never fill it directly.

## Type aliases

Each old ID stays a capability of this package with `type` fixed; `crud-issue-templates` is the `read-type` operation.

| Alias | Parameter | Type row |
| --- | --- | --- |
| `crud-issue-spike`, `crud-issue-epic`, `crud-issue-story`, `crud-issue-task`, `crud-issue-bug`, `crud-issue-doc`, `crud-issue-meeting-notes`, `crud-issue-transcript` | `type` = `spike`, `epic`, `story`, `task`, `bug`, `doc`, `meeting-notes`, `transcript` | This package's type table |
| `crud-issue-assistant`, `crud-issue-skill`, `crud-issue-flow`, `crud-issue-standard`, `crud-issue-case-record`, `crud-issue-resolution-loop`, `crud-issue-qa-fixture`, `crud-issue-communication-ticket` | `type` = `assistant`, `skill`, `flow`, `standard`, `case-record`, `resolution-loop`, `qa-fixture`, `communication-ticket` | The deployment's binding (`binding.issueTypes[<type>].row`); without it the plan returns a `type` gap |
| `crud-issue-templates` | `operation` = `read-type` | Either; returns the row with its headings and exemplar |

`chore` has a type-table row and no alias.

## Inputs

One filled [ticket.md](ticket.md): `operation` (`create|update|read|read-type`), `type`, accepted `title`/`body` with the separately trusted `digest` (`sha256:` of the CRLF-normalised body), `system`, `parent` (`{issue, type}` or none), `labels`, `assignee`, `dedupeKey` (create) or `issue` and `expectedRevision` (update), optional `flow`, `status` and `attention` (🔴/🟡/🟢) as frozen by the caller, `bounds.retries` (0–3), authority, lease and the return route. The target binding is read from the selected profile, never from the ticket.

## Procedure

1. **Plan.** Run `node scripts/scrum/crud-issue.cjs plan <ticket> <binding>`. A `gap` result (exit 1) returns to the caller with every gap before any write: unknown type, missing required heading, digest mismatch, missing dedupe marker, parent rule, unknown label, missing binding option.
2. **Guard.** Execute the plan's first step: `dedupe.check` (create: find an issue with the exact title under the parent, or in the repository, carrying the marker; a match returns `already-matching` and is never recreated; an uncertain create is reconciled by listing the publishing account's issues since the lease start) or `revision.check` (update: drift returns to the caller).
3. **Write once.** Execute `item.create` or `item.update` and `item.link`; `board.await-item` when the binding auto-adds; each `field.set` through crud-item-field. Attention is always a field value, never a label.
4. **Verify.** After about 8 s read the item back and run `node scripts/scrum/crud-issue.cjs verify <plan> <readback>`. `created` or `updated` may carry one `reset` of an automation field: execute it and report it. Any other mismatch is `partial` with the mismatched parts; the caller never recreates a `partial` item.
5. **Return** the result to the immediate caller.

```mermaid
flowchart TD
  A["Ticket + binding"] --> B{"crud-issue.cjs plan"}
  B -->|gap| X["Return gaps; no write"]
  B -->|ready| C{"dedupe or revision check"}
  C -->|match| V["already-matching"]
  C -->|drift| X
  C -->|clear| D["Write via the write Skill; fields via the field Skill"]
  D --> E{"crud-issue.cjs verify"}
  E --> Z["created / updated (one reset) / partial"]
```

## Result

`status` (`created|updated|already-matching|read|found|not_found|partial|blocked|failed|uncertain`), issue number/URL and revision, the read-back, any reset automation field, attempts and the next safe step. `created`/`updated` covers this write only, never the caller's acceptance of the content.

## Stops

- No target binding or no option for the type: `blocked` through publisher-target-setup.
- An uncertain write is reconciled by read-back before any retry, within `bounds.retries`.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |
| Scope | One issue per ticket; batches go |
| Escalation | None automatic; ambiguity, drift or missing authority returns to the caller |

## Checks

- Positive: "create a Story under Epic o/r#1 from this accepted body" routes to `crud-issue-story`, which resolves to this body with `type = story`.
- Exclusion: "compose the Story body for this request" does not route here; content belongs to the calling Assistant (for example Backlog Curator).

