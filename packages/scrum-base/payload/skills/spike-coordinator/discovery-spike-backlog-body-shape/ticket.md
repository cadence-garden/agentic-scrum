# Shape approved Spike · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Spike Coordinator

The card a caller fills to get one approved research question shaped into a Spike body and Investigation Objectives before anything is created. Attach the source Notes or issue and send it to Spike Coordinator. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The research question and the decision it must inform |
| Which work does it concern? | Source Notes or issue, affected areas and known facts, as links |
| What may be done? | Shaping only; no tracker writes |
| What answer is expected? | Spike body and Investigation Objectives, or a rejection with reasons |
| Who receives the answer? | Named caller and return location |

## Reply · Spike Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Shaped, rejected or blocked, in one sentence |
| What is ready? | The draft body and Objectives; a draft is never shown as a created Spike |
| What is unresolved? | Missing information and who can clarify it |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and describes the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-spike-backlog-body-shape.input.v1` / `discovery-spike-backlog-body-shape.output.v1`.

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
| `question` | Required answerable question and the decision it affects |
| `source` | Required source Notes or issue identity, revision, transcript or comment links |
| `areas[]` | Required affected areas, each with a reason; unclear areas name the clarification |
| `known_facts` | Required established facts, agreed constraints, research directions |
| `profile_route` | The answering route from the selected profile's addition |
| `spike_defaults` | Configured time box and artifact fields, or explicit absence |

Apply the decision checks and configured reject rules; keep body and Objectives distinct; never invent a quote. The body, the Objectives and the readable reply name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `notes-spike-shape-v1` (Spike Coordinator, inside the Spike create Skill) | Initiator Assistant Spike Coordinator, target the Spike body shape Skill, same owner | Question, source, areas, facts and route from the Spike create card |
| `spike-shape-direct-v1` | Initiator and receiver, target | Question, source, areas, facts, bounds, immediate return |
| Manual request (provenance) | Initiator: the Assistant that received the owner's request through the Gardener | One question, the request as provenance |

Same-owner calls use this contract without inventing transport.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checks, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, clarification owner, wake condition | Keep the checkpoint |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Reconcile before any permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `shaped`, `rejected`, `blocked` or `invalid_input:<reason>`, with correlation and revisions |
| `markdown_description` | Tracker-ready Spike body |
| `objectives` | Separate Investigation Objectives referring to the body |
| `decision_check` | Linkage, scope and exit results; reject reasons |
| `gaps` | Missing information and clarification owner |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
