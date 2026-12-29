---
name: validation-backlog-bug-file
description: >-
  QA files one bug end to end from a symptom, a link to the original
  report or a failed verification-run case: tracker template, duplicate check,
  one bug type, gate, default assignee, parent placement and verified readback.
  Investigation starts later, when a developer takes the Bug into Delivery.
  Only QA files bugs.
---

# File a bug

## Metadata

| Field | Value |
|-------|-------|
| `level` | L2 |
| compute | judgment |
| `status` | active |
| `orchestrator` | qa |
| `activities` | validation |
| `upstream` | a reported symptom, a link to the original report, or a failed verification-run case, from any requester |
| `downstream` | the operator reviews the gated bug; repair follows Delivery or the caller's description repair route |

QA owns this flow from intake to the final report. Any other role, an unnamed
assistant or the gardener asked to file a bug hands the request to QA: the
symptom, the link to the original report and any evidence, verbatim. They do
not write the issue. An explicit request to file the reported bug is authority
for one Bug matching that report, or for one comment adding the report to the
existing bug it duplicates; it is not authority for other items.

## Load for this invocation

Resolve the selected QA package role and applicable optional consumer additions, [QA role](../../../agents/qa/core.md),
its [Bug case](../../../agents/qa/cases/bug.md),
[bug authorship](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) and
[deployment bindings](cadence-resource:@cadence-garden/assistant-base:instructions/deployment-bindings.md). Steps 3–5 use
[QA create bug](../validation-qa-backlog-bug-create/SKILL.md).

## 1. Intake

Take the symptom and every supplied link. Read the original report through an
available connector (chat thread, ticket, email); when it cannot be read, ask the
requester to paste it rather than guessing. Record who reported what, when and
where; keep the link. A reported symptom is not an independent reproduction.

For a [description-only verification-run case](#description-only-verification-run-case)
the request also carries the failed Run and case, the exact description
revision, the expectation, the observed output and the suggested parent when
known. A missing `verification.run`, `verification.case`, `verification.description_revision`,
`verification.observed` or filing authority returns `blocked` with those field names
before any write.

## 2. Find the backlog

Resolve the tracker project and repository where this project's bugs live, from
the deployment. Ambiguous project or repository: ask before any write. A missing
binding stops with the exact gap. The template and required fields are resolved
where they are used, in steps 4 and 5.

## 3. Search for duplicates

Search open and closed in-scope bugs for the same observable problem. Never file
a second bug for an open one. Reconcile prior effects for the same request ID
first: a replayed request returns the existing Bug or comment.

- **Confident match** (the same observable problem, open): add the new case to
  the existing bug as one QA comment — the report, the new evidence, who reported
  it and when, and the link to the original report — as a `comment.add` write request to Publisher,
  then the gate per [tracker needs-attention](cadence-resource:@cadence-garden/assistant-base:instructions/tracker-needs-attention.md);
  read it back and report the existing bug to the requester. Reconcile an earlier
  comment for the same report first; never post it twice. Steps 4–6 do not run.
- **Possible match**: show it with the differences and ask the requester whether
  it is the same problem before any write.
- **Possible closed match**: ask, as for any possible match.
- **Closed match**: a likely regression. File a new bug (steps 4–7) linked to the
  closed one, and say so in the report.

## 4. Author the report

Resolve the tracker's own bug template and the bug title convention, then prepare
the body section by section: reported and
expected behavior with the basis for the expectation (or "to be agreed"),
reproduction, environment, evidence and the link to the original report. The Bug
template is the format rules of the publication request; each evidence screenshot
sits at its own `{{media:<id>}}` marker in the section it proves. No
cause, code or fix options; those belong to Dev's later investigation. Title
follows the project's bug title convention. Use [QA prepare bug](../validation-qa-backlog-bug-prepare/SKILL.md)
when the report needs preparation.

## 5. Create, verify, read back

Resolve the bug type binding, the gate binding, the default assignee, the
allowed area labels and the board fields. Invoke [QA create bug](../validation-qa-backlog-bug-create/SKILL.md)
in delegated mode with this flow's authority; a regression carries the link to
the closed bug it repeats, and a verified parent is passed for native placement.
QA create bug hands the write off to the Backlog Curator (role `backlog-curator`,
Skill ticket `po-backlog-delegate-publisher-issue-create`), which goes to the Publisher;
QA never creates the Bug itself.
Its required-field gate fails closed before the write when any template section,
the single bug type, the gate or the configured assignee is missing. Read the
created issue back and compare every field; report and stop on a mismatch
instead of creating again.

## 6. Place the Bug

- **Description-only verification-run case:** place the Bug under the affected backlog issue
  as its native parent; otherwise under the nearest relevant parent; when none
  can be identified, directly in the authorized backlog. Read the placement back.
- **Implementation Bug:** leave it in the backlog for Delivery selection. Dev
  investigation starts when a developer takes the Bug into Delivery
  (Dev bug investigate, `trigger: named-bug`);
  this flow does not dispatch it.

## 7. Report

Return the bug link and what was set: repository, title, template sections,
type, labels (area), gate, assignee, parent or direct placement, board fields
and the duplicate check result. For a confident duplicate, return the existing
bug and the comment link instead. The caller decides delivery routing, retest
and completion.

## Description-only verification-run case

Used when a caller's verification Run fails because an issue description does not
produce the expected behavior.

| Aspect | Rule |
| --- | --- |
| Evidence | The failed Run and its observed output are admissible evidence; no new reproduction is required. The report states the case input, the expected behavior with its basis and the observed output. The request ID, Run ID and link, and description revision are recorded in the Bug's evidence section and in every case comment, so replay reconciliation can search on them. |
| Identity | Request ID, Run ID and description revision. A replay with the same identity returns the existing Bug. The same revision failing in a new Run is a confident duplicate: one case comment on the existing Bug. |
| Placement | Affected issue as native parent, else nearest relevant parent, else direct in the authorized backlog. |
| Investigation | None from this flow. The owner repairs the description and the caller sends the same Bug, the original case and the revised description snapshot to its own Verify. |
| Verify result | Recorded by QA through this flow as one case comment on the same Bug: Verify Run, revised description revision, verdict and evidence link. It is never a new Bug, even though the revision differs. The gate is not raised again for a Verify result. Pass: report it so the owner can clear the gate. Fail or unrun: the Bug stays open and repair stays pending. |

## Checklist

- [ ] QA filed it; the requester's material was handed over verbatim
- [ ] Original report read or pasted, or verification Run linked; its link is in the body
- [ ] Prior effects for the same request reconciled; duplicate search done: confident match commented, possible match asked, closed match filed as a linked regression
- [ ] Template body with no cause, code or fix
- [ ] One bug type, area label when known, gate, assignee, placement; read back
- [ ] No Dev dispatch from this flow

Context routing: validation-backlog-bug-file.
