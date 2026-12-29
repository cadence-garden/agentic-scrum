# QA refinement contribution · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: QA (`qa`)

The card a caller fills to get QA's refinement view of one admitted item: one `## Refinement — QA` comment with executable scenarios, targeted regressions and an explicit disposition. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and Publisher bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which item needs QA's refinement contribution in this round |
| Which work does it concern? | Item and revision, PO acceptance criteria, linked requirements and specifications, the Dev contribution (or, in the direct or manual case, why there is none) |
| What may be done? | One QA comment and, only when needed, the board's Attention value, both through Publisher; no label, no status or body change |
| What answer is expected? | Disposition, comment link, scenario summary, open questions |
| Who receives the answer? | The Coordinator at its Refine Backlog checkpoint, or the named caller |

## Reply · QA fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | The disposition and result, skip, block or failure in one sentence |
| What is ready? | The posted comment with its link and the scenario summary; a scenario or draft is never shown as an executed result |
| What is unresolved? | Missing information, unresolved prerequisites, blocked items, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance. The comment itself follows the layout in [SKILL.md](SKILL.md#comment-layout): marker, In short, scenarios with AC, targeted regressions, gaps, then the closed agent details.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-qa-refinement-comment.input.v1` / `discovery-qa-refinement-comment.output.v1`.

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
| `acceptance` | Required PO acceptance criteria and linked requirements and specifications with revisions; earlier QA decisions |
| `dev_predecessor` | Required Dev contribution comment from this invocation; in the direct or manual case, a justified absence instead |
| `affected_contracts` | Affected Assistant, Skill and Flow contracts, for targeted regression |
| `profile_and_policy` | Process profile; estimate eligibility per the declared policy |
| `publication_binding` | Verified binding to Publisher: QA composes the comment and, when needed, the Attention value; Publisher picks its own write path and returns the read-back. A missing binding returns the drafted comment as a gap |
| `prior_effects` | Existing QA refinement comment for this round, or verified absence |
| `provenance` | For a manual request: the person's request as routed by the Gardener |

Comment-only: no status transition, no body edit, no label. Scenarios map to AC and contracts, with targeted regressions and unresolved prerequisites; coverage is never invented.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `refine-qa-contribution-v1` (Refinement Coordinator, running Refine Backlog) | Initiator Refinement Coordinator, target the QA refinement Skill, receiver QA | Item, acceptance, Dev predecessor, affected contracts, profile, bounds; return to the Refine Backlog checkpoint |
| `qa-refinement-contribution-direct-v1` | Initiator, target | Same fields, Dev predecessor or its justified absence, `provenance` for a manual request routed by the Gardener; immediate return |

A manual one-time request reaches QA through the Gardener; the receiving Assistant becomes the initiator and records the request as `provenance`. Flow reaches this Skill only. These are defined cases, not observed dispatches; an unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Full OUT with disposition, comment read-back, scenario summary, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gates, partial results, pending owner, wake condition; the `blocked` comment link when Publisher is bound | Keep the checkpoint; only independent authorized work continues |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile before any separately permitted retry |

A reply without its disposition is not accepted. A duplicate reply reuses the saved disposition and repeats nothing.

### Output fields

| Field | Content |
| --- | --- |
| `disposition` | **Required** `contributed\|not_applicable\|blocked`, each with its comment; silence is never a disposition |
| `correlation` | Request and upstream correlation, exact revisions |
| `comment` | Link and read-back, for every disposition |
| `scenarios` | Summary: scenarios mapped to AC, targeted regressions, unresolved prerequisites |
| `questions` | Material open questions with answer options and suggested respondent; a routing role stays internal and is never printed next to a person |
| `gaps` | Missing predecessor, sources or bindings |

</details>
