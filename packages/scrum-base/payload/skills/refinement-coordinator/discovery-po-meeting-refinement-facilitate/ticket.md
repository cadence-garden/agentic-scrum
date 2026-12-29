# Contribution facilitation · Communication Ticket

Skill: [discovery-po-meeting-refinement-facilitate](SKILL.md) · Owner: Refinement Coordinator

The card for [contribution facilitation](SKILL.md). The Coordinator fills it for
itself while running the [Refinement Skill](../discovery-meeting-refinement-hold/SKILL.md),
or for a manual request received through the Gardener. Definition only; dispatch and
publication bindings still need verification.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Facilitate the admitted round so the Product Owner can resolve it |
| Which work? | The admitted issues, linked, with the refinement run they belong to |
| What may be done? | Comment-only contributions; a summary comment; Story Points for an eligible Story |
| What answer is expected? | Every contributor's disposition, the summary, the estimate outcome, open questions |
| Who gets the answer? | The checkpoint, or the Assistant that received the manual request |

## Readable reply · Coordinator fills

| Question | Answer to give |
| --- | --- |
| What happened? | Facilitated, incomplete (who is pending), blocked or skipped |
| What is ready? | Summary link and contributor links |
| What is still open? | Pending contributors, open questions, gaps, partial writes |
| Who acts next? | Product Owner on a complete set, otherwise the pending contributor |

## Request fields (from Request)

Stable request ID and upstream ID (the Refine Backlog request), operation, run and step;
initiator kind `Assistant` and reference; target with exact Skill and
contract revisions; receiver; applied source revisions; preset reference and
revision; scope and finite bounds, attempt cap and fallback owner; return destination
and correlation; urgency with its reason; checkpoint, pending owner and wake event. A
retry keeps the same identity.

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `items` | Required: admitted issues with revisions, current bodies and comments |
| `expected_contributors[]` | Required per issue: role, owning Assistant, Skill and card. Dev: Senior Developer → its refinement comment Skill on its card. QA: QA → its refinement comment Skill on its card. Architect disabled in refinement |
| `estimate_policy` | Required: role, unit and scale for estimates and whether a Story Points field exists |
| `publication_binding` | Required: the verified Publisher route for the summary comment and the Story Points field |
| `checkpoint` | Required: the Refine Backlog checkpoint and prior effects of this round |

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `refine-facilitate-internal-v1` | Initiator Assistant Refinement Coordinator; target the facilitate Skill; receiver Refinement Coordinator | Admitted issues, contributors, profile, bounds; return to the Refine Backlog checkpoint |
| Manual one-time request | Initiator the receiving Assistant; target; receiver | One admitted issue and the owner's request as provenance |

The Flow
reaches this card only through running.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `items[].contributions[]` | Per expected contributor: role, Skill, card, `disposition` (`contributed`, `not_applicable`, `blocked`, `missing_response`), link or reason |
| `items[].status` | `facilitated`, `incomplete` (pending contributor named; never sent to Product Owner), `blocked` or `skipped` |
| `items[].summary` | Summary comment link and read-back |
| `items[].estimate` | Eligible Story estimate and Story Points outcome, or null with reason |
| `items[].questions` | Merged open questions with source and respondent |
| `checkpoint` | Saved continuation |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT with evidence and correlation | continues to completeness and Product Owner resolution |
| Blocked | Missing input, pending owner, wake condition | Supply the input; no dependent effects |
| Failed | Observed error, partial effects, checkpoint, next owner | Reconcile before any permitted retry |

A duplicate reply reuses the saved result and repeats no effect.

