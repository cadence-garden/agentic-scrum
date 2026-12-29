<!-- Generated from schemas/board-states.json by scripts/scrum/board-states.cjs render; do not edit by hand. -->

# Status workflow

The one logical board-state model of scrum-base: each state is a Flow (stage) and a Status. Provider fields and options come from the deployment's binding (binding.fields.flow/status and their option names). A move between Flows (a Done state to the next Flow's Ready) belongs to the selected profile's routing, not to a scrum-base Skill.

A transition is checked with `validateTransition` in [board-states.cjs](../../../scripts/scrum/board-states.cjs) before any write; a denied transition writes nothing.

## Flows and statuses

| Flow | Statuses | Work item types | Core Flow |
| --- | --- | --- | --- |
| Meeting Transcript | Ready, In Progress, Done | transcript | `summarize-transcripts` |
| Meeting Notes | Ready, In Progress, Done | meeting-notes | `process-meeting-notes` |
| Spike Refinement | Ready, In Progress, Done | spike | `refine-spikes` |
| Questions | Ready, In Progress, Done | spike, epic, story, task, bug, chore, doc | `answer-questions` |
| Spike Promotion | Ready, In Progress, Done | spike | `promote-spikes` |
| Refinement | Ready, In Progress, Done | epic, story, task, bug, chore, doc | `refine-backlog` |
| Technical Breakdown | Ready, In Progress, Done | story | `break-down-stories` |
| Delivery | Ready, In Progress, Evaluation, Done | story, task, bug, chore | `implement-stories` |

## Entry

A created item enters at the Ready status of a Flow whose types include its type; the caller freezes the entry state and Publisher writes it through crud-issue.

## Transitions inside a Flow

| Flow | From | To | Set by | Capabilities | When |
| --- | --- | --- | --- | --- | --- |
| Meeting Transcript | Ready | In Progress | meeting-coordinator | `summarize-transcripts` | claim |
| Meeting Transcript | In Progress | Done | meeting-coordinator | `summarize-transcripts` | after the accepted OUT, through the authorized source adapter |
| Meeting Notes | Ready | In Progress | meeting-action-processor | `process-meeting-notes` | claim |
| Meeting Notes | In Progress | Done | meeting-action-processor | `process-meeting-notes` | every required authorized output verified |
| Spike Refinement | Ready | In Progress | spike-coordinator | `refine-spikes`, `discovery-spike-backlog-spike-investigate` | claim, or investigation start (Flow unchanged) |
| Spike Refinement | In Progress | Done | spike-coordinator | `refine-spikes` | declared research criteria met, through the bound stage adapter |
| Questions | Ready | In Progress | refinement-coordinator | `answer-questions` | claim |
| Questions | In Progress | Done | refinement-coordinator | `answer-questions` | answers published and read back |
| Spike Promotion | Ready | In Progress | backlog-curator | `promote-spikes` | claim |
| Spike Promotion | In Progress | Done | backlog-curator | `promote-spikes`, `discovery-backlog-spike-promote` | every approved action has its verified artifact |
| Refinement | Ready | In Progress | refinement-coordinator | `refine-backlog` | claim |
| Refinement | In Progress | Done | refinement-coordinator | `refine-backlog`, `discovery-po-meeting-refinement-facilitate` | facilitation summary exists and the completion state reads back |
| Technical Breakdown | Ready | In Progress | senior-developer | `break-down-stories` | claim |
| Technical Breakdown | In Progress | Done | senior-developer | `break-down-stories` | plan, tasks and coverage read back |
| Delivery | Ready | In Progress | senior-developer | `implement-stories`, `delivery-dev-story-ship` | claim; a Dev child Task starts under an admitted In Progress parent |
| Delivery | In Progress | Evaluation | senior-developer | `implement-stories`, `delivery-dev-story-ship` | PR verified Ready for review at the current head |
| Delivery | In Progress | Done (task) | senior-developer | `delivery-dev-story-ship`, `delivery-dev-subtasks-update` | a Dev child Task completes after the verified-success PR handoff |

## Owned by the composing process

- Done → Ready: A move to the next Flow is the selected profile's routing Flow.
- Delivery Evaluation → Done: Acceptance of a Story or Bug is decided by the composing process (for example its Verify Stories Flow), not by scrum-base.

## Attention

The attention gate is the binding's: an Attention field value (🔴/🟡/🟢) or a configured label, per Assistant Base tracker-needs-attention. A 🔴 or labelled item is not advanced by any transition here.
