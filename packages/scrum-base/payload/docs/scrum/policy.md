# Scrum operating policy
Apply this process policy alongside the selected task contract and confirmed project
configuration. This package supplies Scrum meanings; availability is not activation.

## Work and responsibility
The declared backlog types are Spike, Epic, Story, Task, Bug, Chore, Doc, Meeting Notes
and Transcript; each has one row in the [type table](../../schemas/issue-types.json).
Research maps to Doc; Release maps to Chore unless the project explicitly binds a
different representation. PO owns product descriptions, prioritization and Spike
questions; Dev owns implementation/investigation contributions and explicit technical
work; QA owns bug reports. Preserve observable acceptance in the public description.
Use descriptive titles. A Development child Task uses `Dev: <descriptive task name>`.
The [taxonomy](process/issue-taxonomy.md) resolves labels and type/state meanings.
Never invent provider types or change native types. An operational-only request with
no repository deliverable is classified as investigation or deferred work.

Lifecycle phases are Ideation, Discovery, Delivery and Validation
([phase definition](process/phases/phase-definition.md)). Each type follows its declared
path through the [board states](process/status-workflow.md), not every path. [Status permissions](process/agent-status-permissions.md) and
[completion criteria](platform/definition-of-done.md) constrain transitions.
Human review/approval gates remain required. Delegated PRs return to the conversational
owning Gardener for an exact-head review comment and owner-performed merge.

## Task policy
Refinement uses [refinement policy](tasks/refinement.md);
implementation planning/publication uses [engineering policy](tasks/engineering.md);
backlog authoring/promotion/question review uses [backlog policy](tasks/backlog.md).
How work is admitted to delivery (for example a timeboxed planning event or a continuous
issue queue) is defined by the composing process package.
