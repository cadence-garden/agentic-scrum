---
instance:
  id: meeting-root
  type: meeting
  parent: ../process-definition.md
---

# Meeting definition (root)

> **Parent:** [process-definition.md](../process-definition.md)

## Purpose

Template for **non-ceremony meetings** that feed the PLO discovery and alignment pipeline. Meetings produce raw or semi-structured inputs that agents transform into backlog artifacts.

## Required sections (every meeting type)

| Section | Content |
|---------|---------|
| When | Trigger, frequency |
| Attendees | Human roles + agent roles (if any) |
| Inputs | Prep materials, prior context |
| Activities | Typical agenda |
| Outcomes | Artifacts, GitHub issues created |
| Agent playbook | Post-meeting agent/skills workflow |
| DOD gate | Research or assessment gate, if applicable |

## Meeting types index

| Meeting | Doc | Primary outcome |
|---------|-----|-----------------|
| Discovery meeting | [discovery-meeting.md](discovery-meeting.md) | **Meeting script** → Meeting Notes → Spikes |
| Dev planning meeting | [dev-planning-meeting.md](dev-planning-meeting.md) | Subtasks + test plan outline → `Delivery / In Progress` |
| Stakeholder sync | [stakeholder-sync.md](stakeholder-sync.md) | Alignment notes → PO assessment |

**Canonical flow:** [backlog-issue-flow.md](../backlog-issue-flow.md)

## GitHub intake

Meeting record storage, routing and follow-up are explicitly declared by the selected process.
A saved note does not authorize creating work items or sending communications.
