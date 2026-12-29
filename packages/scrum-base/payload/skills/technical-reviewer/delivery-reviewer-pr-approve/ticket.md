# Approve the PR · Communication Ticket

Skill: [delivery-reviewer-pr-approve](SKILL.md) · Owner: Technical Reviewer

The card for the [Approve the PR Skill](SKILL.md). The caller fills it with the
PR review
record, attaches the PR and sends both to the
Technical Reviewer.
The Skill owns this template; each caller owns its preset. This is a definition, not
a live binding. Semantic pair: `delivery-reviewer-pr-approve.input.v1` /
`delivery-reviewer-pr-approve.output.v1`.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Which PR revision to approve and the review behind it |
| Which work? | The PR, the reviewed SHA and the PR review record |
| What may be done? | Submit one approval for that SHA; merge stays separate |
| What answer is expected? | The approval review link for the exact SHA |
| Who gets the answer? | The checkpoint or the named caller |

## Readable reply · Technical Reviewer fills

| Question | Answer to give |
| --- | --- |
| What happened? | Approved, stale head, blocked or uncertain |
| What is ready? | The approval review link and its SHA |
| What is still open? | A moved head, a missing binding or an uncertain submission |
| Who acts next? | The separate merge process, or the PR review for the current revision |

The readable part stays above the collapsed agent block of a filled card. If it and
the structured fields disagree, acceptance waits until they are reconciled.

## Request fields (from Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID (the PR review request), operation, run and step; a retry keeps the same identity |
| Caller and target | Initiator kind `Assistant`, initiator, target Skill with exact Skill and contract revisions, receiving Assistant |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed effect (one approval), expected OUT, finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination (the suspended checkpoint), callback correlation |
| Urgency | 1–10 or unknown with its reason; urgency never grants permission |

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `pr` | Required: repository, PR number and URL |
| `reviewed_sha` | Required: the SHA assessed |
| `review_ref` | Required: the PR review record; its nonblocking recommendations go in the summary |
| `reviewer` | Required: independent reviewer identity |
| `bindings` | Required: verified hosted review submission capability (Publisher `review.submit` with a reviewer identity distinct from the author; the Technical Reviewer supplies that identity to Publisher's learn request and never submits itself) |

Re-read the head right before submitting; if it moved, drop the pending approval and
return `stale_head`. Never send a duplicate or no-op approval.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `review-approve-v1` (Technical Reviewer at the suspended checkpoint) | Initiator Assistant; target; receiver | PR, reviewed SHA, review record, bounds, return |
| Manual request via the Gardener (provenance inside the Assistant entry) | Initiator Assistant, which fills this card; target | One PR and reviewed SHA with its review record, provenance, bounds, return |

The Peer Review profile variants list this Skill for loading; dispatch happens only
through. A manual request creates no third caller kind, public command or
schedule.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `outcome` | `approved`, `stale_head`, `blocked`, `uncertain` or `failed`, with correlation |
| `review` | Approval review link, submitted SHA and readback |
| `recovery` | For an uncertain submission: reconciliation result and next owner |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, readback, request and revision correlation | Continue with the receipt |
| Partial / blocked | Stale head or missing binding, pending owner, wake condition | Keep the checkpoint; reviews the current revision or waits for the binding |
| Failed | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile the PR's reviews before any permitted retry |

A duplicate reply reuses the saved result and repeats no effect.

