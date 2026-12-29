# Scrum task entry

Before direct resolver calls, require the installed selected Plant API and call
`plant.assertDirectContext({profile})` with the caller-selected profile (legacy
when omitted). The exact released Assistant Base dependency supplies this API;
report an incompatible installation if the guard fails.
Do not call absent methods or generate substitutes.

Use confirmed project context and the selected
[execution contract](cadence-resource:@cadence-garden/assistant-base:AGENTS.md).
Gardener selects the applicable Scrum task from the user's request.

Use the installed selected Plant API directly. Legacy callers keep
`plant.resolveConduct({consumer})` and `plant.resolveContext({consumer, capabilityId})`.
When the consumer explicitly selects contextual loading, preserve
`profile: 'contextual'`, semantic `contexts`, confirmed `projectAdditions` and
wrapper-owned `projectContexts` through conduct, task and role calls. Never reset
an already selected profile to the legacy default. Read returned required
descriptors, then existing project additions. Before each operation select all
applicable semantic modules from the returned catalog; unknown operations or
missing required sources stop the dependent action. See the foundation's
[contextual contract](cadence-resource:@cadence-garden/assistant-base:docs/process/contextual-conduct.md).
A known capability actor supplies its role context;
use `plant.resolveRole({consumer, roleId, capabilityId, flowId})` when selecting
a role explicitly. Descriptors identify owner, path, absolute location and layer.
Existing scoped consumer additions apply last. Missing additions need no generated
wrapper or empty configuration. Read actual selected bindings on demand before
the action that needs them. `plant.roles()` and `plant.capabilities()` expose
metadata for discovery; do not load every role body to choose a task.

Native host adapters and source compatibility shims are opt-in. Resolving context
does not create consumer files, activate a role or verify external access.

| Request | Process guide |
|---|---|
| Configure or reconcile Scrum work | [Scrum setup](terraforming.md) |
| Configure GitHub labels or fields | [Labels and fields](platform/github-taxonomy.md) |
| Facilitate backlog refinement | [Refinement](tasks/refinement.md) |
| Plan implementation or ship admitted work | [Engineering](tasks/engineering.md) |
| Review questions, author or promote backlog work | [Backlog](tasks/backlog.md) |
| Facilitate the refinement event | [Refine Backlog](../../skills/flows/refine-backlog/SKILL.md) |

[Process policy](policy.md) defines the common Scrum meanings.
Check the selected task's prerequisites before execution.

Contextual loading retains every selected Scrum task and inherited capability
extension; it never drops process policy, human approval, authority or local holds.
Only explicitly converted roles use `resolveInterface` for compact parent dispatch.
Established roles without an interface deliberately load their complete selected
role/task contract through `resolveRole`, preserving the selected shared profile
and all applicable semantic scopes. Existing bounded dispatch reports the legacy
role/task representation in parent context;
new incomplete definitions and corruption cannot take that compatibility route.
No full parent history, silent model changes or native enforcement are implied.
