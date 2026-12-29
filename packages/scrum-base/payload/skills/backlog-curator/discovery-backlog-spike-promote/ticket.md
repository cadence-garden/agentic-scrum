# Promote Spikes · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Backlog Curator

The card a caller fills to have one Spike's accepted Resolution carried into the backlog. Attach the source Spike with its accepted Resolution and approved action plan and send it to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which Spike's accepted Resolution goes into the backlog, and the expected outcome |
| Which work does it concern? | The Spike, the accepted Resolution and its revision, each approved action with its destination, existing linked work, as descriptive links |
| What may be done? | The approved create, update, link and document actions and their destinations, with limits in plain words |
| What answer is expected? | Verified links per action, relationships, and the Spike's completion read-back or what remains |
| Who receives the answer? | Named caller and return location; who decides `Spike Promotion / Done` |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | Concrete issues, documents and relationships with links; a plan or draft is never shown as done |
| What is unresolved? | Actions sent back to the lead PO, missing bindings, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-backlog-spike-promote.input.v1` / `discovery-backlog-spike-promote.output.v1`.

### Request envelope (Request contract; loop rules when a loop is declared)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs, effects and destinations, expected OUT, positive finite budget, attempt cap and used count, missing-branch action, fallback owner |
| Return | Reply required, immediate destination, callback correlation, original return chain, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |
| Precedents | Applicable real cases with candidate or applied state and evidence |

### Skill fields

| Field | Requirement |
| --- | --- |
| `source` | Source Spike, research and full discussion, accepted Resolution permalink and revision, existing artifact map |
| `approval` | Concrete action-plan revision or digest and the matching human approval |
| `actions[]` | Stable `action_id`, intent `create`, `update`, `link`, `skip` or `defer`, exact payload, destination, parent and dependency endpoints, read-back criteria; an empty list is valid |
| `profile` | Selected installed process profile and binding revision |
| `bindings` | Create: the create Skill with its ticket. Update and link: the update Skill with its ticket. Status: the Skill and card the profile's addition to Backlog Curator declares. Documents: Publisher → the document Skill with its ticket. All writes through Publisher; Backlog Curator composes the content. Plus Dev-authored technical payloads where needed, review and attention constraints, recovery receipts |
| `checkpoint_ref` | Existing checkpoint or null; resume keeps the original identity |

Input integrity is the only check besides the approval check: the Spike exists, is readable and open, the card is complete, action IDs are unique and no other run holds the Spike. Selection, queue order and claims belong to the caller.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Flow preset of Promote Spikes, filled by the resolved profile variant | Initiator Flow (the variant), target the promotion Skill, receiver Backlog Curator, profile of the variant | Spike and Resolution revision, approved actions, destinations, queue evidence and claim, bounds, callback, checkpoint |
| *Promote Spikes · direct request* | Initiator and receiver, target | One Spike with its Resolution, scope, authority, bounds, immediate return; no queue claim |
| `po-promote-request-v1` (pending) | Initiator, receiver, approval owner | As above; verify the executor binding first |
| `accepted-resolution-promote-v1` | Initiator, receiver; only after an accepted Resolution | Spike, Resolution, scope, bounds, return to its checkpoint |
| Manual request (provenance) | Initiator: the Assistant that received the owner's request through the Gardener | One Spike, the owner's request as provenance, authority, bounds, single return |

Profile variants are alternative bindings of one Flow, not extra callers. A manual request is not a third initiator kind.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence and read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale input, unmet gate, completed actions and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / cancelled | Observed error or stop, known and uncertain effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed`, `cancelled` or `invalid_input:<reason>`, with correlation and exact revisions |
| `actions[]` | Per `action_id`: `verified`, `reused`, `pending`, `failed`, `uncertain`, `skipped` or `deferred`, link, revision, read-back |
| `relationships` | Verified parent and dependency endpoints, source backlinks, foundation assessment evidence |
| `completion` | New children at `Refinement / Ready`; the Spike at `Spike Promotion / Done`, or the open obligation; explicit no-delivery allowed |
| `recovery` | Remaining action IDs, uncertain effects, holds kept, next owner, safe continuation |

Receipt, acknowledgement, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect; a missing reply never satisfies a required join.

</details>
