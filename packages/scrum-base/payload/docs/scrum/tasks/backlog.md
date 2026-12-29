# Scrum backlog policy
Use configured logical types and authored templates. PO owns ordinary Story/Epic
product bodies and Spike questions; Dev provides explicit technical Task/Chore
content and investigation comments; QA authors Bug reports. Story descriptions retain
`As a {persona}, I want {capability}, so I can {benefit}` and observable acceptance.
Technical details belong to their declared author; do not infer technical ownership
from an issue's current assignee. Child Development Tasks use `Dev: <task name>`.
A new item reaches the tracker only as a publication request to Publisher that
carries its type template (required sections, labels, fields) as format rules;
the published item is read back and compared section by section.

After creating, updating or commenting on an issue, apply the configured attention
gate (an Attention field value or a label), resolved from the selected binding per
[tracker-needs-attention](cadence-resource:@cadence-garden/assistant-base:instructions/tracker-needs-attention.md).
Automated promotion, refinement and lifecycle advancement skip items the gate holds. Do not remove the gate without scoped
human authority. Question review is the deliberate exception: review selected gated
issues with the operator, post one answers comment per issue, read back, then remove
the gate. Never edit the body as part of that question-review operation. Every
gate change and comment here is a publication request to Publisher.

Promotion requires a concrete approved create/update/link plan, complete scoped
reuse search and verified handoff. Blocking dependencies run prerequisite → dependent
and remain distinct from parent/child links. Source closure requires completed research
and approved transfer; unsupported writes remain pending, never successful promotion.

`process/ready-for-planning` marks readiness for delivery selection and is removed when
the issue is admitted to delivery. It does not itself grant implementation readiness.
Resolve actual allowed labels and lifecycle meanings in [taxonomy](../process/issue-taxonomy.md)
and [status permissions](../process/agent-status-permissions.md).
