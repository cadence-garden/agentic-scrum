# Architecture story comment · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Architect

The card a caller fills to get one architectural perspective on a Story. Attach the Story and its complete thread and send card + inputs to Architect. An incomplete card comes back unexecuted with the reason. **Planned** in the Architect catalog; Architect is disabled in refinement until the role is described. **Definition only:** this contract establishes no runtime dispatch, schedule or activation.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which Story needs an architecture view, and why now |
| Which work does it concern? | The Story, its revision and complete thread |
| What may be done? | One comment and the Attention policy, through Publisher; no status change |
| What answer is expected? | The contribution with read-back, or `already_represented` |
| Who receives the answer? | Named caller and return location |

## Reply · Architect fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Contribution, already represented, block or failure in one sentence |
| What is ready? | Comment link and read-back, Attention receipt if any |
| What is unresolved? | Missing inputs, open questions, binding gaps |
| Who acts next? | Named owner and next action |

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-arch-story-comment.input.v1` / `discovery-arch-story-comment.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed effects (one comment, Attention per policy), expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `role`, `artifact` | Fixed `architect`, `story` |
| `story_ref` | Required one Story with revision and complete thread |
| `authority` | Required: one comment; Attention policy (the Attention field) |
| `process_profile` | Required selected profile and binding revision |
| `return_destination` | Required immediate caller, callback correlation, allowed continuation |
| `provenance` | Required initiator kind and reference; a manual request records the owner's request routed through the Gardener |
| `bounds` | Required finite budget, attempt cap and fallback owner |

Input integrity is the only check: the Story exists, is readable and open, one Story per card, not claimed by another run. A failing card returns untouched as `invalid_input:<reason>` (`invalid_input:closed`, `invalid_input:claimed`). Selection, filters, ordering, schedules and resume windows belong to the caller.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `arch-story-comment-direct-v1` (Architect) | Initiator and receiver, target | Story, thread, authority, provenance, bounds, return |

No Flow or refinement preset: Architect is disabled in refinement until the role is described.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, pending owner, wake condition | Return for the named missing evidence; no dependent effects |
| Failed / unexpected | Observed error, partial effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `contribution` | Comment URL with read-back, or `already_represented` with the existing contribution |
| `attention` | Attention field write receipt or none |
| `invalid[]` | `invalid_input:<reason>` |

Advisory only: no product decisions, no adjudication of other roles.

</details>
