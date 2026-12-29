# Request PR changes · Communication Ticket

Skill: [delivery-reviewer-pr-changes-request](SKILL.md) · Owner: Technical Reviewer

The card for the [Request PR changes Skill](SKILL.md). The caller fills it with the
PR review findings,
attaches the PR and sends both to the
Technical Reviewer.
The Skill owns this template; each caller owns its preset. This is a definition, not
a live binding. Semantic pair: `delivery-reviewer-pr-changes-request.input.v1` /
`delivery-reviewer-pr-changes-request.output.v1`.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Which PR revision needs changes and the substantiated blockers |
| Which work? | The PR, the reviewed SHA and the PR review findings |
| What may be done? | Submit one change request for that SHA, reusing existing threads |
| What answer is expected? | The review link and one thread link per finding |
| Who gets the answer? | The checkpoint, which sends the PR Return to Delivery |

## Readable reply · Technical Reviewer fills

| Question | Answer to give |
| --- | --- |
| What happened? | Changes requested, stale head, blocked or uncertain |
| What is ready? | The review and its finding threads for the exact SHA |
| What is still open? | A moved head, a missing binding or an uncertain submission |
| Who acts next? | The author fixes and asks for re-review of the new head |

The readable part stays above the collapsed agent block of a filled card. If it and
the structured fields disagree, acceptance waits until they are reconciled.

## Request fields (from Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID (the PR review request), operation, run and step; a retry keeps the same identity |
| Caller and target | Initiator kind `Assistant`, initiator, target Skill with exact Skill and contract revisions, receiving Assistant |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed effect (one change request), expected OUT, finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination (the suspended checkpoint), callback correlation |
| Urgency | 1–10 or unknown with its reason; urgency never grants permission |

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `pr` | Required: repository, PR number and URL |
| `reviewed_sha` | Required: the SHA assessed |
| `findings[]` | Required: blocking findings with ID, severity, verified diff line or summary, and the existing thread to reuse |
| `summary` | Required: overall PR questions and nonblocking recommendations |
| `reviewer` | Required: independent reviewer identity |
| `bindings` | Required: verified hosted review submission capability (Publisher `review.submit` with a reviewer identity distinct from the author; the Technical Reviewer supplies that identity to Publisher's learn request and never submits itself) |

Re-read the head and existing threads right before submitting; if the head moved,
return `stale_head`. Never duplicate a comment; never propose or publish a missing
Test Plan.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `review-changes-v1` (Technical Reviewer at the suspended checkpoint) | Initiator Assistant; target; receiver | PR, reviewed SHA, findings, summary, bounds, return |
| Manual request via the Gardener (provenance inside the Assistant entry) | Initiator Assistant, which fills this card; target | One PR and reviewed SHA with its findings, provenance, bounds, return |

The Peer Review profile variants list this Skill for loading; dispatch happens only
through. A manual request creates no third caller kind, public command or
schedule.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `outcome` | `changes_requested`, `stale_head`, `blocked`, `uncertain` or `failed`, with correlation |
| `review` | Review link, submitted SHA and readback |
| `threads[]` | Per finding ID: thread link |
| `recovery` | For an uncertain submission: reconciliation result and next owner |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, readback, request and revision correlation | sends the PR Return to Delivery |
| Partial / blocked | Stale head or missing binding, pending owner, wake condition | Keep the checkpoint; reviews the current revision or waits for the binding |
| Failed | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile the PR's reviews and threads before any permitted retry |

A duplicate reply reuses the saved result and repeats no effect.

