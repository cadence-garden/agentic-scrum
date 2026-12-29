# Scrum sprint setup requirements

First apply the sprint-free
[Scrum Base setup](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/terraforming.md);
it covers tracker work, refinement, estimates, labels/fields and role enabling.
This layer adds the sprint-specific requirements.

| Selected operation | Sprint requirement |
|---|---|
| Sprint planning | Confirm backlog view/manual priority, velocity source or median over five finished sprints, configured sprint calendar, assignment policy and exact plan approval before writes |
| Technical Breakdown or Ship | Verified current-sprint selection on top of the core admitted-delivery selection |
| GitHub board setup | [Canonical eight-view, field and Backlog Sprint presentation policy](../tasks/github-board-setup.md) |
| Scrum Master | [Scrum Master control](../tasks/scrum-master.md) with trusted project binding |

Use [Scrum tracker example](../../../.cadence/scrum/examples/github-tracker.example.yaml),
the [agile-scrum profile](../../../.cadence/profiles/agile-scrum.yaml) and the
[sprint process requirements](../../../schemas/scrum-sprint-policy.schema.yaml) as
declarations, not proof of a configured board. Verify calendar dates/durations and
concrete field IDs. Missing supported provisioning requires an operator action,
never invented sprints.
