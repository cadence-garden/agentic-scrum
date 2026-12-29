# Investigate Spike · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Spike Coordinator

The card a caller fills to have one approved Spike's question framed and its technical investigation handed to Dev (Senior Developer, `refinement-spike` case). Attach the Spike with its Investigation Objectives comment and send it to Spike Coordinator. **Planned / not active:** direct requests only; routine investigation runs. **Definition only:** no runtime dispatch, schedule or activation.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | A short request and its intended outcome |
| Which work does it concern? | One approved Spike with its Objectives comment; repository and time box |
| What may be done? | Frame and hand off to Dev; investigation-start status and progress comment through Publisher. No Epic or Story, no technical findings written by Spike Coordinator |
| What answer is expected? | Dev handoff receipt, progress comment and Taken As recommendation, or the gap when Dev is not bound |
| Who receives the answer? | Named caller, return location, expected next decision |

## Reply · Spike Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Handed off, blocked or failed, in one sentence |
| What is ready? | Receipts and links; a plan is never shown as done work |
| What is unresolved? | Missing binding, open questions, partial effects |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and describes the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `spike-investigate.input.v1` / `spike-investigate.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Applied sources | Source URLs and exact applied revisions |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |
| Branches and recovery | Required branches, missing-branch action, checkpoint, pending owner, wake event |

### Skill fields

| Field | Requirement |
| --- | --- |
| `spike_ref` | Required one repository-qualified Spike with current revision |
| `objectives_ref` | Required Investigation Objectives comment |
| `approval` | Required: refinement-entry status or a recorded human approval to investigate |
| `repository`, `time_box` | Required |
| `dev_binding` | Required: Senior Developer `refinement-spike` case (read-only); unavailable → gap |
| `process_profile` | Required selected profile and binding revision; context only, never selection |
| `return_destination` | Required immediate caller, correlation, allowed continuation |
| `provenance` | Required initiator kind and reference; manual: the owner's request via the Gardener |
| `bounds` | Required finite budget, attempt cap, stop condition, fallback owner |

Input integrity is the only check: one Spike, readable and open, Objectives present, approval present, not claimed. Invalid: `invalid_input:no_objectives`, `invalid_input:not_approved`, `invalid_input:claimed`. Selection, order and schedules belong to the caller.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `spike-investigate-direct-v1` | Initiator and receiver, target | Spike, Objectives, approval, repository, time box, Dev binding, provenance, bounds, return |

No Flow or other Assistant preset exists.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, evidence, correlation, remaining gaps | Caller follows only its declared continuation |
| Blocked | Missing or stale fields, partial results, pending owner, wake condition | Return for the named evidence; no dependent effects |
| Failed / unexpected | Observed error, partial effects, safe checkpoint, next owner | Reconcile before any permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `dev_handoff` | Handoff receipt or the missing-binding gap |
| `status_write` | Publisher receipt for the investigation-start status (board Status `In Progress`, Flow unchanged), or null |
| `progress_comment` | Publisher receipt for the progress and Taken As comment |
| `promotion_handoff` | Readiness for promotion with Product Owner approval |
| `invalid[]` | `invalid_input:<reason>` |

Technical findings stay in Dev's own comment. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
