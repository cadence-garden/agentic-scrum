# Architect Epic refinement review · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Architect

> **Disabled in refinement until the Architect role is described.** The Coordinator case `refine-arch-review-v1` is not invoked, and the direct case `arch-epic-review-direct-v1` and manual requests are **dormant**, so no case is active. This contract is kept for re-enablement only. **Definition only:** executor and dispatch bindings need verification before any execution.

When re-enabled, the card obtains Architect's explicit disposition for the requested item: advisory review content for an Epic once is activated, `not_applicable` with reason for any other item type, `blocked` with reason for an Epic before activation.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which admitted item needs Architect's disposition, and the expected outcome |
| Which work does it concern? | The item and revision; for an Epic its children, body, comments and linked architecture documentation |
| What may be done? | One advisory comment through Publisher; no status change, no creation |
| What answer is expected? | Disposition with comment link, recommended investigations, open questions |
| Who receives the answer? | Named caller and return checkpoint |

## Reply · Architect fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | The disposition in one sentence (today: disabled) |
| What is ready? | Comment link and read-back; recommendations kept apart from actions taken |
| What is unresolved? | Missing inputs, open questions, binding gaps |
| Who acts next? | Named owner and next action |

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-arch-epic-review.input.v1` / `discovery-arch-epic-review.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Permitted comment scope, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `item`, `epic` | Required admitted item reference, revision and Issue Type; `epic` is the same reference for an Epic, else null (Architect returns `not_applicable`); for an Epic, its child issues, current body and comments |
| `architecture_docs` | Linked architecture documentation with revisions |
| `publication_binding` | Verified binding to Publisher: Architect composes the comment as a publication request; Publisher selects its own write path and returns the readback. A missing binding returns the composed comment and the gap and starts the Publisher learning flow; Architect never writes itself |
| `prior_effects` | Existing Architect comment for this request, or verified absence |

Comment-only, advisory.

### Caller presets

| Preset (owner) | State | Fixed values | Per call |
| --- | --- | --- | --- |
| `refine-arch-review-v1` (Refinement Coordinator, running Refine Backlog) | **Disabled** | Initiator Refinement Coordinator, target the epic review Skill, receiver Architect | Item (Epic or not), for an Epic its children and docs, bounds; return to the Refine Backlog checkpoint |
| `arch-epic-review-direct-v1` (Architect) | **Dormant** | Initiator, target | Same fields; immediate return |
| Manual one-time request | **Dormant** | Initiator: the receiving Assistant; target | One Epic, the user's request as provenance |

These are defined cases, not observed dispatches.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, comment read-back, correlation, gaps | Caller follows only its declared continuation |
| Blocked / disabled | `invalid_input:kind_disabled` today; when re-enabled, missing input, pending owner, wake condition | No dependent effects |
| Failed / unexpected | Observed error, partial effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `disposition` | Required `contributed`, `not_applicable` or `blocked`; silence is never a disposition |
| `correlation` | Request and upstream correlation, exact revisions |
| `comment` | Comment link and read-back, required for every disposition |
| `investigations` | Recommended deeper investigations with reasons |
| `questions` | Open questions |
| `gaps` | Missing sources or bindings |

</details>
