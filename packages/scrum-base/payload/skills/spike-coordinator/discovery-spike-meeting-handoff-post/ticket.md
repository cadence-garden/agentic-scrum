# Post Spike handoff · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Spike Coordinator

The card a caller fills to get a Spike's Investigation Objectives posted and the Spike linked from its source Notes. Attach the Spike and the source Notes and send it to Spike Coordinator. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The Spike and source item that must be connected |
| Which work does it concern? | Spike link, Objectives and the source Notes action |
| What may be done? | One Objectives comment and one source return link, through Publisher |
| What answer is expected? | Both links with read-back, or the exact gap |
| Who receives the answer? | Named caller and return location |

## Reply · Spike Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Posted, reused, blocked or failed, in one sentence |
| What is ready? | The two comment links; composed bytes are never shown as posted |
| What is unresolved? | Missing binding or uncertain effect |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and describes the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-spike-meeting-handoff-post.input.v1` / `discovery-spike-meeting-handoff-post.output.v1`.

### Request envelope (Request contract; loop rules when a loop is declared)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `spike` | Required Spike reference and revision |
| `objectives` | Required Objectives payload and digest |
| `source_action` | Required source Notes identity and revision, `action_id` |
| `publication_binding` | Required verified route to Publisher for the Objectives comment and the return-link comment |
| `dedupe` | Existing Objectives comment or source link, or verified absence |

Reuse an existing comment or link; never post twice. Both comments and the readable reply name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `notes-spike-handoff-v1` (inside) | Initiator Assistant, target, same owner | Spike, shaped Objectives, source action, publication binding |
| Manual request (provenance) | Initiator: the Assistant that received the owner's request through the Gardener | One Spike and source, the request as provenance |

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, completed items and receipts, pending owner, wake condition | Keep the checkpoint |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile before any permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `posted`, `reused`, `blocked`, `failed` or `invalid_input:<reason>`, with correlation |
| `objectives_link` | Objectives comment link with read-back |
| `source_link` | Source Notes return link with read-back |
| `gaps` | Missing binding or uncertain effect, next owner |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
