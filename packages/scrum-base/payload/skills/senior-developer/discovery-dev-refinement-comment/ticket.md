# Dev refinement contribution · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to get Development's refinement view of one admitted item: one `## Refinement — Dev` comment (frontend view included when relevant), an eligible estimate and an explicit disposition. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and Publisher bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which item needs the Dev view in this round |
| Which work does it concern? | Item and revision; acceptance basis (criteria and designs for a Story, governing standard and exemplar for a definition item); dependency projection |
| What may be done? | One Dev comment; no status or body change |
| What answer is expected? | Disposition, comment link, eligible estimate, questions |
| Who receives the answer? | The Coordinator at its Refine Backlog checkpoint, or the named caller |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | The disposition and result, skip, block or failure in one sentence |
| What is ready? | The posted comment with its link; a draft is never shown as posted |
| What is unresolved? | Missing information, blocked items, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance. The comment itself follows the layout in [SKILL.md](SKILL.md#comment-layout).

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-dev-refinement-comment.input.v1` / `discovery-dev-refinement-comment.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow\|Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Comment-only scope, expected OUT, finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `item` | Required reference, type and revision; current body and comments |
| `acceptance_and_design` | Required acceptance basis with revisions: criteria and linked designs for a functional Story; governing standard and exemplar layout for a definition item (Skill, Flow, Assistant, ticket contract, Doc) |
| `dependencies` | Incoming blocking links and prerequisite states, or verified absence |
| `profile_and_policy` | Process profile; estimate policy (role, artifact, unit, scale) |
| `specialist_scope` | Frontend scope indicator for delegation to the Frontend Developer under Senior Developer rules |
| `publication_binding` | Verified binding to Publisher; Publisher picks its own write path. A missing binding returns the drafted comment as a gap |
| `prior_effects` | Existing Dev comment for this round, or verified absence |

Comment-only: no status transition and no body edit.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `refine-dev-contribution-v1` (Refinement Coordinator, running Refine Backlog) | Initiator Refinement Coordinator, target the Dev refinement comment Skill, receiver Senior Developer | Item, acceptance basis, designs, dependencies, profile, bounds; return to the Refine Backlog checkpoint |
| `dev-refinement-contribution-direct-v1` | Initiator, target | Same fields, `provenance` for a manual request routed by the Gardener; immediate return |

These are defined cases, not observed dispatches; an unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Full OUT with disposition, comment read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gates, partial results, pending owner, wake condition | Keep the checkpoint; only independent authorized work continues |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile before any separately permitted retry |

A reply without its disposition is not accepted. A duplicate reply reuses the saved disposition and repeats nothing.

### Output fields

| Field | Content |
| --- | --- |
| `disposition` | **Required** `contributed\|not_applicable\|blocked`, each with its comment |
| `correlation` | Request and upstream correlation, exact revisions |
| `comment` | Link and read-back, for every disposition |
| `estimate` | Eligible estimate in the declared unit, or null with reason |
| `dependencies` | Prerequisite findings and missing links surfaced |
| `questions` | Material open questions with suggested respondent; a routing role stays internal and is never printed next to a person |
| `gaps` | Missing sources or bindings |

</details>
