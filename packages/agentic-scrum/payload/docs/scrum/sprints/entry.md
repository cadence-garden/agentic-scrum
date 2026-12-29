# Scrum (sprint) task entry

This package composes the sprint-free
[Scrum Base entry](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/entry.md)
and adds sprints and the Scrum Master. Read the core entry first; it defines the
direct resolver API, contextual loading and the core task guides. Apply the
[sprint layer policy](policy.md) on top of the core
[process policy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/policy.md).

| Request | Process guide |
|---|---|
| Configure or reconcile Scrum (sprint) work | [Sprint setup](terraforming.md) |
| Configure GitHub labels, fields or board views | [Canonical board setup](../tasks/github-board-setup.md) |
| Facilitate backlog refinement | [Refinement](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/tasks/refinement.md) |
| Plan implementation or ship current-sprint work | [Engineering](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/tasks/engineering.md) with the [sprint layer](policy.md#engineering-selection) |
| Review questions, author or promote backlog work | [Backlog](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/tasks/backlog.md) |
| Enable, suspend, resume or invoke the Scrum Master | [Scrum Master control](../tasks/scrum-master.md) |
| Plan a sprint | [Sprint planning](../../../skills/flows/sprint-planning/SKILL.md) |
| Selected Scrum ceremony | [Ceremony index](../process/ceremonies/ceremony-definition.md) |

Check the selected task's prerequisites before execution. The sprint layer never
drops core process policy, human approval, authority or local holds.
