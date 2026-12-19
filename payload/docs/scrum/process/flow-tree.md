# Flow tree of a Scrum installation

Doc: Scrum process overview · Flow → entry Assistant → entry Skill → contributors

Each Scrum Flow is either a Scrum variant of a Core Flow (it adds only Scrum context: selection, limits,
sprint children) or a Flow this package owns. The owner starts a Flow through the Gardener; each run
resumes its saved checkpoint and an empty selection ends the pass. No Flow here registers a start-system
caller or a schedule. Assistants and their packages: [assistants-and-skills.md](assistants-and-skills.md).

## Discovery

```text
Prepare Meeting skills/flows/prepare-meeting
└─ Meeting Coordinator · discovery-meeting-prepare (card Prepare Meeting · Ticket contracts)
   ├─ Backlog Researcher · prepare backlog research (`discovery-po-meeting-prepare-backlog-research`, card Prepare backlog research · Ticket contracts)
   ├─ Meeting History Researcher · prepare history research (`discovery-po-meeting-prepare-history-research`, card Prepare history research · Ticket contracts)
   └─ Publisher · agenda save

Summarize Transcripts · Scrum skills/flows/summarize-transcripts-scrum → Core Summarize Transcripts
└─ Meeting Coordinator · discovery-meeting-notes-process
   ├─ Source Reader · transcript read
   ├─ four research branches (Backlog Researcher, Meeting Documentation Researcher, Meeting Communications Researcher, Meeting History Researcher)
   └─ Publisher · Notes save

Process Meeting Notes · Scrum skills/flows/process-meeting-notes-scrum → Core Process Meeting Notes
└─ Meeting Action Processor · process-approved-meeting-notes-actions
   └─ Publisher · approved placements and linked-issue comments

Refine Backlog · Scrum skills/flows/refine-backlog-scrum → Core Refine Backlog
└─ Refinement Coordinator · discovery-meeting-refinement-hold-scrum (→ `discovery-meeting-refinement-hold`, ticket Refinement · Ticket contracts)
   ├─ discovery-po-meeting-refinement-facilitate
   ├─ Senior Developer · discovery-dev-refinement-comment
   ├─ QA · discovery-qa-refinement-comment
   ├─ Product Owner · discovery-po-meeting-refinement-resolve
   └─ Question Router · discovery-open-questions-route, Scrum calendar route

Refine Spikes · Scrum skills/flows/refine-spikes-scrum → Core Refine Spikes
└─ Spike Coordinator · discovery-backlog-spike-refinement
   └─ spike research and investigation (`discovery-spike-backlog-spike-investigate`), Publisher

Answer Questions · Scrum skills/flows/answer-questions-scrum → Core Answer Questions
└─ Refinement Coordinator · discovery-backlog-questions-resolve, label mode
   └─ Question Router · discovery-open-questions-route

Promote Spikes runs in Scrum as its Core Flow; its status Skill (`po-backlog-status-update`) comes from the
Backlog Curator addition (Backlog Curator · Scrum addition).

Scrum routing (labels and Status, no stages): Backlog Curator · po-backlog-status-update, preset scrum-route-v1,
rules in docs/scrum/additions/backlog-curator.md (Backlog Curator · Scrum addition).
```

## Sprint and delivery

```text
Plan Sprint · Scrum
└─ Sprint Planning Coordinator · plan-sprint-scrum (Sprint planning commit and its card; the Product Owner performs its steps until the role is registered)
   ├─ fit check: delivery-po-sprint-backlog-plan (Sprint backlog plan, card preset plan-sprint-selection-v1)
   └─ Product Owner decides; the operator confirms through the Gardener; Publisher writes

Break Down Stories · Scrum skills/flows/break-down-stories-scrum → Core Break Down Stories
└─ delivery-technical-breakdown · Implementation Planner contributes

Implement Stories · Scrum skills/flows/implement-stories-scrum → Core Implement Stories
└─ Senior Developer · delivery-dev-story-ship

Peer Review · Scrum skills/flows/peer-review-scrum → Core Peer Review
└─ Technical Reviewer · peer review Skills of Core Peer Review

Verify Stories · Scrum · Coordinate Sprint · Scrum · Check Sprint · Scrum
· Roll Over Sprint · Scrum
└─ Scrum Master and QA; defined by their issues
```

