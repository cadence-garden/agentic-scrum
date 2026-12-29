# Architecture spike proposal · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Architect

The card a caller fills to get an architecture Spike proposal for one item. Attach the item that carries the technical unknown and its thread and send card + inputs to Architect. An incomplete card comes back unexecuted with the reason. Steps defined; the source still marks the Skill `planned`. Direct requests only; Architect is disabled in refinement until the role is described. **Definition only:** this contract establishes no runtime dispatch, schedule or activation.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which item may hide an architecture unknown, and what decision is waiting |
| Which work does it concern? | The item, its revision and full thread, any supplied design |
| What may be done? | Read; at most one advisory comment if authorized; no creation, no status change |
| What answer is expected? | A Spike proposal per unknown, or `no_material_unknown` |
| Who receives the answer? | Named caller and return location |

## Reply · Architect fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Proposal, no unknown, block or failure in one sentence |
| What is ready? | The proposal and the comment link if posted; a proposal is never shown as a created Spike |
| What is unresolved? | Missing inputs, open questions, binding gaps |
| Who acts next? | The caller decides whether to create the Spike through Backlog Curator |

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-arch-spike-propose.input.v1` / `discovery-arch-spike-propose.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed effects (optional single comment), expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `item_ref` | Required one item with revision and complete thread |
| `comment_authority` | Required: whether one advisory comment may be posted |
| `process_profile` | Required selected profile and binding revision |
| `return_destination` | Required immediate caller, callback correlation, allowed continuation |
| `provenance` | Required initiator kind and reference; a manual request records the owner's request routed through the Gardener |
| `bounds` | Required finite budget, attempt cap and fallback owner |

Input integrity is the only check: the item exists, is readable and open, one item per card, not claimed by another run. A failing card returns untouched as `invalid_input:<reason>` (`invalid_input:closed`, `invalid_input:claimed`). Selection, filters, ordering, schedules and resume windows belong to the caller.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `arch-spike-propose-direct-v1` (Architect) | Initiator and receiver, target | Item, thread, comment authority, provenance, bounds, return |

No Flow preset and no refinement preset.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, pending owner, wake condition | Return for the named missing evidence; no dependent effects |
| Failed / unexpected | Observed error, partial effects (for example an uncertain comment), safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `proposal` | Per unknown: blocked decision, Spike question, evidence target, affected components, suggested time box, investigating role, existing Spike reference; or `no_material_unknown` |
| `comment_ref` | Publisher receipt when posted, else null |
| `invalid[]` | `invalid_input:<reason>` |

Creating the proposed Spike is a separate decision through Backlog Curator; Architect never creates directly.

</details>
