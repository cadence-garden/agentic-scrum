# Review the PR · Communication Ticket

Skill: [delivery-reviewer-pr-review](SKILL.md) · Owner: Technical Reviewer

The card for the [Review the PR Skill](SKILL.md). The caller fills it, attaches the PR
(plus the owning issue and any artifacts it has) and sends both to the
Technical Reviewer.
The Skill owns this template; each caller owns its preset. This is a definition, not
a live binding. Semantic pair: `delivery-reviewer-pr-review.input.v1` /
`delivery-reviewer-pr-review.output.v1`.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Which PR needs an independent review and what it changes |
| Which work? | The PR, repository and exact head SHA, the owning issue and Development evidence when there is any, as descriptive links |
| What may be done? | Review this revision and record a decision on it; merge authority stays elsewhere |
| What answer is expected? | The decision for the reviewed SHA, findings with their threads, the author's next step |
| Who gets the answer? | The named caller and return place; for changes requested, the Delivery checkpoint that receives the PR Return |

## Readable reply · Technical Reviewer fills

| Question | Answer to give |
| --- | --- |
| What happened? | Approved, changes requested, incomplete, stale head or blocked, in one sentence |
| What is ready? | The submitted review and finding threads, with links, for the exact SHA |
| What is still open? | Blocking findings, a material assessment gap or a missing reviewer binding |
| Who acts next? | The author fixes and asks for re-review, or the separate merge process takes over |

The readable part stays above the collapsed agent block of a filled card. If it and
the structured fields disagree, acceptance waits until they are reconciled.

## Request fields (from Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation, run and step, the actual source issue or PR; a retry keeps the same identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill with exact Skill and contract revisions, receiving Assistant and the verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, continuation allowed per outcome |
| Urgency | 1–10 or unknown with its reason; urgency never grants permission |

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `pr` | Required: repository, PR number and URL; the diff must be readable |
| `head_sha` | Required: exact current head SHA; a moved head is reviewed at its current revision and the mismatch is checkpointed |
| `profile` | Required: the selected process profile |
| `scope` | Optional: known in-scope intent and owning issue |
| `artifacts` | Optional: Test Plan, results, QA comment, screenshots, Development evidence; their absence alone is never a gate |
| `delivery_handoff` | For Delivery: the originating checkpoint, the verified Ready-for-review readback and the matching SHA; null for a named PR or discovery |
| `continuation` | Saved continuation, earlier findings and decisions for a re-review; null on a first pass |
| `independence` | Required: reviewer identity and evidence of independence from the author and the implementation |
| `bindings` | Required: verified hosted review submission capability; without it the call returns `blocked` |

**The only validation is input integrity:** readable, independent, head known, not
claimed, not already decided. A failing card comes back untouched as
`invalid_input:<reason>`. Do not clone, run or reproduce the change; never propose or
publish a missing Test Plan. An approval for revision A never approves revision B.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| Family preset of Flow Peer Review and its installed profile variants | Initiator Flow (the resolved variant); target; receiver; that variant's profile | PR, current head SHA, selection evidence and claim, scope, artifacts, finite bounds, callback and checkpoint |
| `delivery-review-handoff-v1` (Senior Developer at the Story delivery checkpoint) | Initiator Assistant Senior Developer; target the PR review Skill; receiver Technical Reviewer | Ready-for-review readback, PR and verified SHA, owning issue and evidence, PR Return destination |
| *Review the PR · direct request* (Technical Reviewer) | Initiator Assistant; target; receiver | One named PR and head, scope, bounds, immediate return; no queue claim |

A manual request is not another caller kind: it reaches one of these Assistants
through the Gardener and is recorded as `provenance`. Profile variants are alternative
bindings of one Flow family, not separate parallel callers.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `outcome` | `approved`, `changes_requested`, `incomplete`, `stale_head`, `blocked` or `failed`, with request and upstream correlation and exact revisions |
| `reviewed_sha` | The SHA actually reviewed and re-read before submission |
| `reviewer` | Reviewer identity and independence evidence |
| `findings[]` | Per finding: ID, severity, blocking flag, verified diff line or summary, thread link, disposition on re-review |
| `decision` | Receipt from the approve or changes-request Skill for this SHA, or the kept existing decision with no no-op review |
| `pr_return` | For changes requested: the PR Return sent to the Delivery checkpoint and its correlation |
| `checkpoint` | Saved continuation, remaining scope and resume condition |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, checked evidence and readback, request and revision correlation, remaining gaps | Check OUT and run only the continuation it declared |
| Partial / blocked | Missing or stale fields, unmet gates, completed items and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile real state before any permitted retry; no automatic escalation |

Receipt, acknowledgement, acceptance and the executed continuation are separate facts.
A duplicate reply reuses the saved result and repeats no effect.

