# Technical description draft · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have Senior Developer draft a code-grounded technical description for one explicit technical improvement request. Attach the request and any existing evidence and send card and inputs to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor binding must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The user's explicit technical request and why it needs an issue |
| Which work does it concern? | Confirmed item type, selected repository, proposed boundary, existing evidence |
| What may be done? | Read and inspect code, draft only; no issue, code, pull request or lifecycle change |
| What answer is expected? | Technical description, evidence references, verification criteria, open decisions |
| Who receives the answer? | The named caller (Product Owner or Backlog Curator) and its return location |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The draft with evidence links; a draft is never shown as a created issue |
| What is unresolved? | Missing information, open decisions, gaps in evidence |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-dev-technical-description-draft.input.v1` / `discovery-dev-technical-description-draft.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow\|Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Provenance | For a manual request: the owner's request routed through the Gardener to the initiating Assistant |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `request_text` | Required: the user's explicit technical improvement request, verbatim |
| `item_type` | Required confirmed logical type: technical Chore/Task, tech-debt, or explicitly technical Story/Epic |
| `target_repository` | Required project/repository and base revision |
| `boundary` | Required proposed boundary of the change |
| `evidence` | Optional existing evidence references |
| `bounds`, `return_destination`, `provenance` | Required: finite bounds and fallback owner; immediate caller and correlation; initiator and any routed owner request |

**Only validation:** the request is explicit and technical, and type, repository and boundary are present; otherwise the exact gap returns as `invalid_input:<reason>`.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `po-technical-description-v1` | Initiator, target, receiver | Request verbatim, type, repository, boundary, evidence; return |
| `curator-technical-description-v1` (Backlog Curator) | Initiator Backlog Curator, target the technical description Skill, receiver Senior Developer | The same-scope request that the Backlog Curator's create Skill returned as `dev_contribution_missing`; return to the Backlog Curator |
| `technical-description-direct-v1` | Initiator, target | Request, type, repository, boundary, provenance, immediate return |

These are defined cases, not observed dispatches; an unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`drafted`) | Full OUT, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation, such as a new request |
| Partial / blocked / invalid input | Missing or stale fields, unmet gates, partial draft, pending owner, wake condition | Supply the named input; no dependent effects |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Reconcile before any separately permitted retry |

Receipt, acceptance and continuation are separate steps. A duplicate reply reuses the saved disposition.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `drafted\|partial\|blocked\|invalid_input:<reason>` |
| `technical_description` | Issue body content, technical substance written by Senior Developer |
| `evidence_refs[]` | Code and document references inspected |
| `verification_criteria[]` | How the change will be verified |
| `remaining_decisions[]` | Open decisions with their decision owner |
| `execution_mode` | `native_dev\|portable_role_pass`, as actually used |
| `estimation_eligibility` | `none` for a confirmed nonfunctional Story; otherwise as assessed |

</details>
