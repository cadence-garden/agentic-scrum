# Create approved Spike · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Spike Coordinator

The card a caller fills to get one Spike created or reused for an approved research question, with its Objectives posted and a link back to the source. Attach the source Notes issue and send it to Spike Coordinator. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The approved research question and the decision it must inform |
| Which work does it concern? | Source Notes and action, affected areas and known facts, as links |
| What may be done? | Create or reuse one Spike in the named project; no investigation |
| What answer is expected? | Spike link, Objectives link and source return link, or the exact blocker |
| Who receives the answer? | Named caller and return location |

## Reply · Spike Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Created, reused, blocked or failed, in one sentence |
| What is ready? | The Spike, Objectives and source links; a prepared payload is never shown as saved |
| What is unresolved? | Missing approval or binding, partial effects |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and describes the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-spike-backlog-spike-create.input.v1` / `discovery-spike-backlog-spike-create.output.v1`.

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
| `source_action` | Required source Notes identity and revision, stable `action_id`, approval evidence |
| `question` | Required approved question and the decision it affects |
| `areas[]` | Required affected areas with reasons; known facts and agreed constraints |
| `profile_route` | The answering route from the selected profile's addition |
| `destination` | Required repository, project and initial fields (`Spike Refinement / Ready`) |
| `dedupe` | Required stable key and matching-Spike lookup result |
| `bindings` | Verified creation route Backlog Curator → its create Skill with its ticket, and the Publisher route for the handoff |

A matching Spike is reused, never duplicated. Creation goes only; the investigation is not started.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `notes-approved-spike-v1` (Meeting Action Processor running Process approved Meeting Notes actions) | Initiator Assistant Meeting Action Processor, target the Spike creation Skill, receiver Spike Coordinator | Approved action and question, Notes revision, areas, facts, route, destination, dedupe key, return to that Skill's checkpoint |
| `po-spike-create-request-v1` | Initiator Assistant, receiver | Approved question with approval evidence and source links, profile, bounds, return |
| `spike-create-direct-v1` | Initiator and receiver, target | Approved question and source, destination, dedupe key, bounds, immediate return |
| Manual request (provenance) | Initiator: the Assistant that received the owner's request through the Gardener | One approved question, the request as provenance |

No Flow calls this Skill directly.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gate, completed steps and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile before any permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `created`, `reused`, `blocked`, `failed` or `invalid_input:<reason>`, with correlation and revisions |
| `spike` | Spike reference and URL, read back as Spike type at `Spike Refinement / Ready` |
| `objectives_link` | Objectives comment link from the Objectives Skill, or the gap |
| `source_link` | Return link on the source Notes action, or the gap |
| `gaps` | Unsupported capability, missing information, next owner |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
