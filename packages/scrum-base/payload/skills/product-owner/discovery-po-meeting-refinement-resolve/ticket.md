Skill: [SKILL.md](SKILL.md) · Receiver: Product Owner

# Refinement resolution · ticket

Contract pair `discovery-po-meeting-refinement-resolve.input.v1` /
`discovery-po-meeting-refinement-resolve.output.v1`. The Skill owns this contract;
each caller owns the preset it fills. A definition only: the Skill is planned, so a
filled ticket is returned as `planned / not active` until activation.

## Readable request · caller fills

| Question | What to write |
| --- | --- |
| What decision is needed, and why? | The refined item that now needs a product decision |
| Which work is it about? | Item and revision, facilitation summary, each contributor's disposition, open questions, eligible estimate |
| What may change? | The resolution comment, the Planning handoff label on accept, and authorized field values |
| What answer is expected? | The decision, the comment link and the next owner, or `blocked_incomplete` |
| Where does the answer go? | The Refinement Coordinator's checkpoint, or the caller named here |

## Readable reply · Product Owner fills

| Question | What to write |
| --- | --- |
| What happened? | One sentence with the outcome, including the explicit disposition, or the block |
| What is ready? | Concrete results with evidence links; a draft is never shown as done |
| What is still open? | Missing input, withheld items and any partial effect |
| Who acts next? | The owner by tracker handle (no role label) and the action; a recommendation is kept apart from an action already taken |

The readable part stays visible above the collapsed agent block and states the same
scope and outcome as the fields; if they disagree, the ticket is not accepted until
they match.

<details><summary>Agent contract</summary>

## Envelope (Request, Callback)

| Group | Caller supplies |
| --- | --- |
| Identity | Request ID, upstream request ID or null, operation, run and step, source issue; a retry keeps the same identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill with exact Skill and contract revisions, receiver Product Owner, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and attempts used, fallback owner |
| Return | Reply required, return destination, callback correlation, the continuation allowed per outcome |
| Urgency | 1 to 10 or unknown, with source and reason; urgency grants no permission |

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `item` | Required: reference, type and revision |
| `facilitation` | Required: summary link |
| `contributions[]` | Required: `contributed` (with comment or plan), `not_applicable` (with a short reason) or `blocked` (with the missing input) for every invited contributor; an absent entry or `missing_response` makes the ticket `blocked_incomplete` |
| `questions` | Open questions with source mapping |
| `estimate` | Eligible Story estimate, or null |
| `authority` | The permitted Planning handoff label change on accept (refinement label to planning label, where the profile uses one), field changes and remaining human gates; no attention labels |
| `publication_binding` | Verified Publisher route: the Product Owner composes, Publisher writes and returns readback; defer writes no status |

## OUT · Resolution

| Field | Completion condition |
| --- | --- |
| `decision` | Required: `accept`, `revise`, `defer`, `blocked_incomplete` (pending contributor named) or `blocked` |
| `correlation` | Request and upstream IDs and exact revisions |
| `summary` | Comment link and readback listing every contributor disposition |
| `estimate` | Agreed estimate for an eligible Story, or null |
| `effects` | Label and field outcomes |
| `next_owner` | Next owner by tracker handle (no role label) and action |

## Callback outcomes

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, evidence and readback, correlation, remaining gaps | Check OUT and run only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gates, completed parts, pending owner and wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile real state before any separately permitted retry |

Receipt, acknowledgement, acceptance and continuation are separate events. A duplicate
reply reuses the saved result. A reply without its disposition is not accepted.

## Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `refine-po-resolution-v1` (Refinement Coordinator, running Refine Backlog) | Initiator Refinement Coordinator, target the PO resolution Skill, receiver Product Owner | Item, summary, full dispositions, questions, estimate; return to the Refine Backlog checkpoint |
| `po-refinement-resolution-direct-v1` (Product Owner) | Initiator, target | Same fields; immediate return |
| Manual request via the Gardener | Initiator: the receiving Assistant; target | One item and the person's request, kept as provenance |

These are defined cases, not observed dispatches.

</details>
