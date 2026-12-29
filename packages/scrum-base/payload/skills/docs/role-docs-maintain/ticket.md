# Role documentation maintenance · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: the role the alias names, or Documentation Maintainer

The card a caller fills to have one role's documents audited through the shared docs-role-maintain procedure. An incomplete card comes back unexecuted with the reason.

## Request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which role's documents need an audit now, and why (a finished flow, an approved change, the interval) |
| Which work does it concern? | Role manifest and maintained-document registry, review interval or change context, optional context |
| What may be done? | Read and propose only; nothing is applied |
| What answer is expected? | Audited entries, proposed changes by document, flagged registry rows |
| Who receives the answer? | The named caller and its return location |

## Reply · receiver fills

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The audit result with evidence links; a proposal is never shown as applied |
| What is unresolved? | Missing information, blocked items, partial effects |
| Who acts next? | Named owner and next action |

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `role-docs-maintain.input.v1` / `role-docs-maintain.output.v1`. The envelope follows Request and Callback.

### Skill fields

| Field | Requirement |
| --- | --- |
| `role` | Required: one of `architect`, `backend-developer`, `senior-developer`, `frontend-developer`, `fullstack-developer`, `implementation-planner`, `product-owner`, `qa`, `technical-reviewer`, `spike-coordinator`; fixed when an alias was called |
| `role_registry` | Required: role manifest and maintained-document registry with revisions |
| `review_interval` or `change_context` | One is required |
| `context` | Optional completed-flow context |
| `audit_extras` | Taken from the role manifest's `documentation.audit_extras`; never defined here |
| `bounds`, `return_destination`, `provenance` | Required |

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `docs-agent-role-step-v1` (a composing process's documentation audit) | Target `role-docs-maintain` or the role's alias | Role, registry, interval, optional context |
| `<alias>-direct-v1` (the receiving role) | Initiator and target are the role's alias | Registry, interval or change context, provenance |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `complete\|partial\|blocked\|failed`, as returned |
| `audited_entries[]` | Entries checked, with path, completeness and staleness |
| `proposed_changes[]` | Proposed change per document; not applied |
| `flagged_rows[]` | Registry rows flagged, with reason |
| `forward_ref` | Correlation of the docs-maintain request |

</details>
