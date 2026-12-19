Ticket: Prepare Meeting · Ticket contracts · Skill: `discovery-meeting-prepare` ([SKILL.md](SKILL.md)) · Receiver: Meeting Coordinator

Issue: Prepare Meeting · Ticket contracts

# Prepare Meeting · ticket

Contract pair `discovery-meeting-prepare.input.v1` / `discovery-meeting-prepare.output.v1`. The Skill owns this contract; each caller owns the preset it fills. Definition only: the executor, research, Source Reader and Publisher bindings are verified before execution.

## Readable request · caller fills

| Question | What to write |
| --- | --- |
| What is needed, and why? | The meeting occurrence that needs an agenda and the decisions it should help make |
| Which work is it about? | Meeting context and occurrence, authorized backlog, previous Notes, output document, with descriptive links |
| What may be done? | Read-only research in the named sources and one agenda save to the named destination; limits in plain words |
| What answer is expected? | A saved agenda link with coverage and gaps, or a recoverable draft with the exact save limitation |
| Where does the answer go? | The named caller and return location; the human facilitator reviews the agenda |

## Readable reply · Meeting Coordinator fills

| Question | What to write |
| --- | --- |
| What happened? | One sentence: result, skipped or partial research, block or failure |
| What is ready? | The saved agenda with links; recommendations shown as advice, not answers or decisions |
| What is still open? | Coverage gaps, unreadable sources, unknown respondents, partial effects |
| Who acts next? | Named owner and action; a recommendation kept apart from an action taken |

The readable part stays visible above the collapsed agent block and states the same scope and outcome as the fields; if they disagree, the ticket is not accepted until they match.

<details><summary>Agent contract</summary>

## Envelope (Request standard, Callback standard, Resolution Loop when a loop is declared)

| Group | Caller supplies |
| --- | --- |
| Identity | Request ID, upstream request ID or null, operation, run and step, actual source; a retry keeps the same identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill `discovery-meeting-prepare` with exact Skill and contract revisions, receiver Meeting Coordinator, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed sources and the single output destination, expected OUT, positive finite dispatch, read and wait budgets, attempt cap and attempts used, fallback owner |
| Return | Reply required, immediate return destination, callback correlation, continuation allowed per outcome |
| Urgency | 1 to 10 or unknown, with source and reason; urgency grants no permission |

The receiver validates these before any dependent effect; an unresolved required value returns `blocked` with the missing input. Filled instances belong to their own run, not to this contract.

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `meeting` | Required: meeting context and upcoming occurrence identity; audience `stakeholders`, `joint` or `team`; explicit first-meeting confirmation when it applies. No transcript |
| `sources` | Required: authorized backlog scope and previous same-context Notes locations with revisions; optional permitted sources |
| `strategy` | `attention-window` (default) or explicitly configured `epic-first`; positive qualifying-item limit (default ten) and positive candidate/read budget; any other value is rejected |
| `candidateIssues` | Required: the ordered candidates the caller formed with `strategy`; passed unchanged to `discovery-po-meeting-prepare-backlog-research` on card Prepare backlog research · Ticket contracts |
| `priority` | Bound priority scale and ordering evidence; missing evidence is a named configuration gap |
| `output` | Agenda identity and destination, current revision or verified absence, prior run records and human edits |
| `bindings` | `prepare-backlog-v1` (Backlog Researcher → `discovery-po-meeting-prepare-backlog-research`, card Prepare backlog research · Ticket contracts); `prepare-history-v1` (Meeting History Researcher → `discovery-po-meeting-prepare-history-research`, card Prepare history research · Ticket contracts); Source Reader → `source-read` (card Bounded source read · Ticket contracts) at `prepare.backlog` and `prepare.history`; Publisher → `document-persist` (its card) at `prepare.document` with `prepare-document-persist-v1` |
| `checkpoint_ref` | Existing checkpoint or null for a new request; resume keeps the original request identity |

Sources are read-only: no answers, Q&A, tasks, actions, status, label or body writes, no invented meeting outcomes. Recommendations are advice, never decisions or assignments.

## OUT · Preparation result

| Field | Completion condition |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed` or `cancelled`, with request and upstream correlation and exact input and contract revisions |
| `agenda` | Saved identity, revision and readback, or a recoverable draft with the exact save limitation; attempted, applied and verified reported apart |
| `items[]` | Stable topic ID, decision, options, recommendation with uncertainty, minimum context, origin links, priority, evidenced answering person or role (unknown when unsupported) |
| `research[]` | Backlog and history dispositions with receipts, consumed contribution IDs, scope and original check times; a missing response is incomplete coverage |
| `coverage` | Strategy, limit, evidence basis, unreadable sources, exhausted budgets, explicit gaps |
| `outstanding` | Remaining work, next owner, resume condition |

## Callback outcomes

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Agenda identity and revision with readback, both research dispositions, correlation, remaining gaps | Check OUT and hand the agenda to the human facilitator |
| Partial / blocked | Missing context, source or save capability; available draft and receipts; pending owner and wake condition | Keep checkpoint and draft; continue only independent authorized work |
| Failed / unexpected / cancelled | Observed error or stop, known and uncertain save effects, safe checkpoint, next owner | Reconcile the same output identity before any separately permitted retry; no automatic escalation |

Receipt, acknowledgement, acceptance and continuation are separate events. A duplicate reply reuses the saved disposition and repeats no effect.

## Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `prepare-meeting.flow.169.entry.v1` (Flow [Prepare Meeting](../../flows/prepare-meeting/SKILL.md)) | Initiator Flow Prepare Meeting, target `discovery-meeting-prepare`, receiver Meeting Coordinator | Meeting and occurrence, profile, sources, strategy and limits, candidates, output identity and revision, bounds, callback, checkpoint |
| Direct request (Meeting Coordinator, [Scrum addition](../../../docs/scrum/additions/meeting-coordinator.md)) | Initiator Assistant Meeting Coordinator, target `discovery-meeting-prepare` | Same fields for one occurrence; immediate return |
| `po-prepare-request-v1` (Product Owner, its Scrum addition) | Initiator Assistant Product Owner, target `discovery-meeting-prepare`, receiver Meeting Coordinator | Same fields; executor binding verified before use |
| Manual one-time request | Initiator: the Assistant that received the person's request; target `discovery-meeting-prepare` | One occurrence, the request as provenance, authority, bounds, single return destination |

A manual request adds no third initiator kind, public command or schedule. These are defined cases, not observed dispatches; unknown required bindings return `blocked`.

</details>

