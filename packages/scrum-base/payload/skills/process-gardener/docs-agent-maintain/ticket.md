# docs-agent-maintain · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Process Gardener

**This is the card for docs-agent-maintain — callers take this template, fill it, attach the role selection and each role's document registry and send card + inputs to Process Gardener.** An incomplete card is returned unexecuted with a reason. This file is the installed copy of that card.

## What this card is for

Audit the documentation of several roles at once and get one joined report of proposed updates back. The caller decides which roles to audit and why; this Skill sends each role's entry its own card, joins the results and flags cross-role gaps.

**Participants:** Process Gardener itself (Assistant entry), on a direct request, including a manual request from the project owner, recorded as `provenance`. No Flow calls this Skill; there is no third entry kind.

### Human-readable request · caller fills

| Question | Information to provide |
| --- | --- |
| What is needed, and why? | Why these roles' documentation needs an audit now (a completed flow, an approved change, the periodic review) |
| Which roles and documents? | The selected roles (or the confirmed enabled-role registry) and each role's document registry (links) |
| What may be done? | Read and audit only; proposals are returned, nothing is edited |
| What answer is expected? | One result per role with proposed changes, plus cross-role gaps |
| Who receives the answer? | Named caller and return location |

### Human-readable reply · receiver fills

| Question | Information to provide |
| --- | --- |
| What happened? | Audit complete, partial or blocked, in one sentence, with the number of roles in each state |
| What is ready? | Proposed changes per role and document with evidence links; proposals are not applied edits |
| What remains unresolved? | Roles that did not answer or were blocked, unreadable registries, cross-role gaps, questions for content owners |
| Who does what next? | Each document's content owner decides which proposals to apply and through whom |

Every filled request and reply keeps this readable summary visible above its collapsed agent block. Explain the useful result first; identifiers and machine fields alone do not satisfy the ticket. The summary and structured fields describe the same scope and outcome; conflicting versions block acceptance until reconciled.

<details><summary><strong>Agent contract</strong> (input/output, validation and callback; <a href="">template</a>)</summary>

Semantic pair: `docs-agent-maintain.input.v1` / `docs-agent-maintain.output.v1`. Assistant presets supply instance context; this card defines the required fields.

## Shared request envelope

Inherit the complete request template and callback template; this card adds the Skill-specific fields below, not a replacement protocol.

| Field group | Caller supplies before dispatch |
| --- | --- |
| Invocation identity | Stable request ID, upstream request ID or null, operation/run/step and actual source issue; retries preserve identity |
| Caller and target | Initiator kind `Assistant`, initiator reference, target Skill, exact Skill/card revisions, receiving Assistant Process Gardener |
| Preset | Caller-owned preset reference/revision; fixed values and supplied instance values must satisfy this card |
| Scope and bounds | Allowed inputs/effects, expected OUT, finite budget, attempt cap and fallback owner; no implied authority |
| Return | Reply required, immediate return destination, callback correlation and outcome-specific allowed continuation |
| Urgency | Value 1–10 or unknown, source/reason; urgency does not grant permission |
| Recovery | Checkpoint reference or null for a new request; pending owner and wake event on resume |

The caller completes mandatory fields; the receiving Assistant validates them before dependent effects. Filled runtime instances belong to their actual source/run, not as children of this reusable card.

### Required fields

| Field | Type / requirement |
| --- | --- |
| `roles` | Required: explicit role ids, or a confirmed enabled-role registry with revision; no default roster |
| `role_registries` | Required per role: role manifest and maintained-document registry with revisions |
| `review_interval` | Required: interval or revision range |
| `context` | Optional: completed-flow or approved-change context; not evidence on its own |
| `requested_scope` | Required: audit only, and a report destination if any |
| `provenance` | Required initiator kind (`Assistant`) and reference; for a manual request, the owner's request routed through the Gardener |
| `return_destination` | Required immediate caller, callback correlation and allowed continuation |
| `bounds` | Required finite budget, attempt cap, fallback owner and `role_deadline` (finite response time per role step, within the budget; a role silent past it is `missing_response`); optional `parallel_cap` (1–5, default 1) |

**Input integrity (the only validation).** Each role exists in the installed environment and has a documentation-maintenance entry Skill; its registry is readable at the given revision; no duplicates. An invalid role is returned untouched as `invalid_input:<reason>` (`invalid_input:unknown_role`, `invalid_input:no_entry_skill`, `invalid_input:registry_unreadable`, `invalid_input:duplicate`); the valid roles continue. If every role is invalid, no role card is sent and the disposition is `blocked` with reason `no_valid_role`. An empty `roles` field makes the card incomplete.

### Caller presets

| Caller case | Fixed/prefilled values | Values supplied for each invocation |
| --- | --- | --- |
| Process Gardener · `docs-agent-maintain-direct-v1` | Initiator Assistant; target; receiving owner | Selected roles, registries, interval, optional context, scope, bounds; return to the immediate caller (or to the project owner for a manual request) |

A manual request is not a separate caller: it reaches Process Gardener and is recorded as `provenance` in that preset; the call returns once to the requester.

## Callback routing

| Returned outcome | Required content | Permitted continuation |
| --- | --- | --- |
| Accepted | Disposition `complete`: complete typed OUT, checked evidence, `correlation` and remaining gaps | Caller checks OUT and follows only its predeclared continuation |
| Partial / blocked | Disposition `partial` or `blocked`: missing/stale fields or unmet prerequisites, roles still open (`missing_response`, `blocked`, `invalid_input`), known partial results, pending owner and wake condition | Keep the checkpoint; continue only independent authorized work; no dependent effects |
| Failed / unexpected | Observed error, partial effects, safe checkpoint and next owner | Caller reconciles actual state before any separately permitted retry |

The caller fixes the destination and required result fields before invocation. Duplicate replies reuse the saved disposition and do not repeat effects.

## Output ticket

| Field | Type / completion condition |
| --- | --- |
| `role_results[]` | Per role: role, entry Skill and card, `complete\|partial\|blocked\|missing_response\|invalid_input:<reason>`, and the entry's result exactly as returned (audited entries, proposed changes by document, flagged registry rows) |
| `cross_role_gaps[]` | Documents no role maintains, documents claimed by two roles, requirements slices without an owner, with evidence |
| `report_ref` | The report comment written through Publisher, or null when the card named no destination or no verified Publisher route is bound (the gap is named and the report returned inline) |
| `correlation` | Request ID, upstream request ID and the exact Skill, card and role-entry revisions used |
| `disposition` | `complete` (every role `complete`), `partial` (some roles returned, others still open) or `blocked` (no role could proceed, including `no_valid_role`), with reason and next owner; maps to callback rows Accepted and Partial / blocked |

</details>
