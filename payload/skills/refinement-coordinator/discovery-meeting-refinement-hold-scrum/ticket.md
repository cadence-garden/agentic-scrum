Ticket: Refinement · Ticket contracts · Skill: `discovery-meeting-refinement-hold-scrum`

Issue: `discovery-meeting-refinement-hold-scrum`

# Refinement skill · Scrum · Ticket

This Skill has no card of its own. Its card is the shared Core contract
**Refinement · Ticket contracts**
(skills/refinement-coordinator/discovery-meeting-refinement-hold/ticket.md in Core),
which also serves the base Skill `discovery-meeting-refinement-hold`. IN, OUT, Request
(Request standard) and
Callback (Callback standard)
fields and the outcomes Accepted, Blocked and Failed are exactly those of Refinement · Ticket contracts.

## Scrum values on the shared card

| Field | Value |
| --- | --- |
| Target Skill | `discovery-meeting-refinement-hold-scrum` with its revision; receiver Refinement Coordinator |
| `process_profile` | `Scrum` with this package's binding revision; any other value returns blocked |
| `issue_set` | One to five issues formed by the caller; this profile cannot widen it |

## Caller presets

- `refinement.flow.172.entry.v1`: filled by [Refine Backlog · Scrum](../../flows/refine-backlog-scrum/SKILL.md) (initiator Refine Backlog · Scrum, profile `Scrum`).
- *Refine selected work · direct request*: filled by Refinement Coordinator with profile `Scrum`.
