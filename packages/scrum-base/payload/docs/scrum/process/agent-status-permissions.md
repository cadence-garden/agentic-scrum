<!-- Generated from schemas/board-states.json by scripts/scrum/board-states.cjs render; do not edit by hand. -->

# Agent status permissions

Each role may set only the transitions listed for it, and only through the named capabilities. Everything else is denied by `validateTransition` ([board-states.cjs](../../../scripts/scrum/board-states.cjs)); the source is [board-states.json](../../../schemas/board-states.json). Human holds and the attention gate stop every transition.

## backlog-curator

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Spike Promotion | Ready → In Progress | `promote-spikes` |
| Spike Promotion | In Progress → Done | `promote-spikes`, `discovery-backlog-spike-promote` |

## meeting-action-processor

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Meeting Notes | Ready → In Progress | `process-meeting-notes` |
| Meeting Notes | In Progress → Done | `process-meeting-notes` |

## meeting-coordinator

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Meeting Transcript | Ready → In Progress | `summarize-transcripts` |
| Meeting Transcript | In Progress → Done | `summarize-transcripts` |

## refinement-coordinator

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Questions | Ready → In Progress | `answer-questions` |
| Questions | In Progress → Done | `answer-questions` |
| Refinement | Ready → In Progress | `refine-backlog` |
| Refinement | In Progress → Done | `refine-backlog`, `discovery-po-meeting-refinement-facilitate` |

## senior-developer

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Technical Breakdown | Ready → In Progress | `break-down-stories` |
| Technical Breakdown | In Progress → Done | `break-down-stories` |
| Delivery | Ready → In Progress | `implement-stories`, `delivery-dev-story-ship` |
| Delivery | In Progress → Evaluation | `implement-stories`, `delivery-dev-story-ship` |
| Delivery | In Progress → Done (task) | `delivery-dev-story-ship`, `delivery-dev-subtasks-update` |

## spike-coordinator

| Flow | From → To | Capabilities |
| --- | --- | --- |
| Spike Refinement | Ready → In Progress | `refine-spikes`, `discovery-spike-backlog-spike-investigate` |
| Spike Refinement | In Progress → Done | `refine-spikes` |

## Entry on create

A created item enters at the Ready status of a Flow whose types include its type; the caller freezes the entry state and Publisher writes it through crud-issue. Capabilities: `crud-issue`, `discovery-spike-backlog-spike-create`, `po-backlog-delegate-publisher-issue-create`, `discovery-backlog-spike-promote`, `process-approved-meeting-notes-actions`, `validation-qa-backlog-bug-create`.

## Not set by any scrum-base role

- Done → Ready: A move to the next Flow is the selected profile's routing Flow.
- Delivery Evaluation → Done: Acceptance of a Story or Bug is decided by the composing process (for example its Verify Stories Flow), not by scrum-base.
