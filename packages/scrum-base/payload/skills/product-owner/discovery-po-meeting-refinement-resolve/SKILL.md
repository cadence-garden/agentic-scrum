---
name: discovery-po-meeting-refinement-resolve
description: Product Owner decides accept, revise or defer for one refined item once every expected contributor has given an explicit disposition, and composes the resolution for Publisher. Planned; not active.
---

Owner: Product Owner

# Refinement resolution

**Status: planned.** This file is the contract kept for activation. Until it is
activated, the owner returns any ticket naming it as `planned / not active`, and the
Refinement Coordinator
sends recommendations that the Product Owner decides on directly.

## Purpose

Close refinement for exactly one item. The Product Owner reads the facilitation
summary and every contributor's comment, then chooses one outcome: **accept**,
**revise** or **defer**. It records why, the agreed estimate when the item is an
eligible Story, and who acts next. Nothing else belongs to this Skill: it does not
pick which items are refined, run facilitation, rewrite the item body or publish
anything itself.

Which items enter refinement is settled before this Skill runs, by the caller that
formed the issue set of the refinement Skill
in
groups of five or fewer. This Skill only sees items that Refine Backlog admitted and checks
no board gate of its own.

## IN

One filled ticket for this Skill
(see [ticket.md](ticket.md)), naming this Skill and its revision:

| Field | Meaning |
| --- | --- |
| `item` | The refined item, its type and the revision being decided |
| `facilitation` | Link to the summary produced by facilitation |
| `contributions[]` | One entry per invited contributor with `contributed`, `not_applicable` or `blocked` |
| `questions` | Open questions, keeping their source groups, numbers and links |
| `estimate` | The estimate when the item is an eligible Story, else null |
| `authority` | Which Planning handoff label change and field values may be published; human gates that still apply |
| `publication_binding` | The verified Publisher route for the composed content |
| bounds and return | Finite budget and attempt cap, the return checkpoint and the caller |

Callers: the Refinement Coordinator with `refine-po-resolution-v1` at its Refine Backlog
checkpoint; the Product Owner itself with `po-refinement-resolution-direct-v1`; a
person's one-time request that the Gardener passes on, recorded as provenance.

## Steps

```mermaid
flowchart TD
  T["Ticket arrives at Product Owner"] --> V{"All fields present?"}
  V -->|no| B1["Return blocked + missing field names"]
  V -->|yes| C{"Explicit disposition from every invited contributor?"}
  C -->|no| B2["Return blocked_incomplete + pending contributor"]
  C -->|yes| R["Read item, summary, contributor comments"]
  R --> D{"Product decision"}
  D -->|accept| A["Planning handoff: label moves to the planning label where the profile uses one"]
  D -->|revise| E["Item stays in refinement; exact body change to Backlog Curator"]
  D -->|defer| F["Item stays in refinement; no status write"]
  A --> P["Compose resolution comment and values; hand to Publisher"]
  E --> P
  F --> P
  P --> O["Return decision, readback, next owner"]
```

1. **Validate the ticket.** A missing required field returns `blocked` with the
   Request ID and the field names; nothing is read further or written.
2. **Check completeness.** Each invited contributor needs an explicit disposition.
   An absent entry or a `missing_response` returns `blocked_incomplete` naming who
   is still pending; the item stays in refinement as `incomplete`, and no decision
   is taken from a partial set.
3. **Read** the item, the facilitation summary and each contributor comment.
4. **Decide.**
   - **accept** hands the item to Planning: records refinement as done, and
     where the selected profile works with labels and the item carries the
     refinement label, the label changes to the profile's planning label. Planning
     picks items by that label, so this is a selection requirement, not an alert;
     alerts use the Attention field.
   - **revise** keeps the item in refinement. The exact body change goes to Backlog
     Curator
     for Update authorized issue
     with preset `po-refine-issue-update-v1`.
   - **defer** leaves the item where step 5 puts it; no status is written.
     A freeze status is used only on a board that offers one.
5. **Compose and hand over.** Write the resolution comment in the layout below, plus
   the label change and the authorized field values, and hand them to
   Publisher
   ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)).
   Publisher chooses and fills its own write cards and returns the readback.
6. **Return** the decision, the comment link with readback, the label and field
   outcomes and the next owner to the caller named in the ticket.

### Resolution comment layout

Decision and reason come first, detail next, machine fields last in a closed block
(comment rules).
Sections with nothing to say are left out.

```markdown
<!-- refinement:po:<item> -->
## Refinement — PO resolution

**Decision:** **accept** | **revise** | **defer** — <reason in one or two sentences>.
**Next:** @<handle of who acts next> <what they do>.

### Basis
| Contributor | Disposition | Effect on the decision |
| --- | --- | --- |
| <Dev or QA contribution> | <disposition> | <one line> · comment `<link>` |

### Agreed estimate *(eligible Story only)*
- <value> SP

### Questions and answers *(source numbering kept)*
| # | Question | Answer / status | Source |
| --- | --- | --- | --- |
| Q1 | <text> | <answer or reason> | <link> |

<details><summary>Agent details</summary>

- `decision`: `accept` | `revise` | `defer` | `blocked_incomplete` | `blocked`
- `contributions[]`: <role · disposition> · `estimate`: <value> | `null`
- `effects`: <label and field outcomes>
- `ticket`: · `preset`: <caller preset> · published through Publisher
- `item`: #<n>@<revision> · `summary`: <link> · `run`: <run id>

</details>
```

Questions keep their original grouping, numbering, wording and links; none is
dropped or renumbered.

The comment, the readable reply and the return text name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields. Write `**Next:** @handle decides ...`, never `Name (Product Owner) decides` or `decided by Name, Product Owner`.

## OUT

| Field | Content |
| --- | --- |
| `decision` | `accept`, `revise`, `defer`, `blocked_incomplete` (pending contributor named) or `blocked` (missing input named) |
| `correlation` | Request ID, upstream request ID and the exact revisions used |
| `summary` | Resolution comment link and its readback, with every contributor disposition |
| `estimate` | Agreed estimate for an eligible Story, else null |
| `effects` | What happened to the label and fields |
| `next_owner` | Who acts next (tracker handle, no role label) and on what |

## Owner and handoff

| Party | Part in this Skill |
| --- | --- |
| Product Owner | Runs it and makes the final decision |
| Refinement Coordinator | Sends the ticket, only with a full disposition set |
| Backlog Curator | Applies the revise body change through writing via Publisher |
| Publisher | Writes the comment, label and fields and returns readback |

## Stops and recovery

- Missing field: `blocked` with the field names; no effect.
- Incomplete dispositions: `blocked_incomplete` with the pending contributor; the
  item stays `incomplete`.
- Publisher route not bound or not verified: return the drafted resolution as a gap;
  nothing is published.
- Publisher fails after a partial write: report known and uncertain effects and the
  checkpoint; reconcile actual state before any retry the caller permits.
- A repeated ticket with the same Request ID reuses the saved outcome and repeats no
  write.
- Human gates (exact PoC, vision, inferred needs, changed policy) are never passed
  here; such a decision goes to a person through the Gardener.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | product-owner |
| Executor | Product Owner |
| compute | judgment |
| Batch | One item per call |
| Order | After facilitation and the completeness check |
| Effects | Comment, label and field values only as `authority` allows, always through Publisher |
| Budget | Finite budget and attempt cap from the ticket; none set means no run |
| Readiness | Planned; no live caller; Publisher binding unverified |

