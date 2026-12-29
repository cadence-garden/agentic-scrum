---
name: validation-story-qa-verify
description: >-
  Execute Test Plan from ready for qa; complete or returned + bug. Planned skill.
 
---

# AI Run — QA

**Input:** story `ready for qa`
**Output:** QA notes; status `complete` or `returned`; Bug via delegated create on fail
**Orchestrator:** QA

## Metadata

| Field | Value |
|-------|-------|
| `level` | L2 |
| compute | adversarial |
| `status` | planned |
| `orchestrator` | qa |

## Before you start

1. [QA role](../../../agents/qa/core.md) and [verification case](../../../agents/qa/cases/verification.md).
2. [qa-context.md](cadence-resource:@cadence-garden/assistant-base:docs/instances/templates/agent-context.template.md) (when present)
3. [agent-status-permissions.md](../../../docs/scrum/process/agent-status-permissions.md#qa)
4. Story Test Plan section from technical breakdown

## Preconditions

- Story status `ready for qa` (human merge upstream).
- Test Plan present in story description or subtasks.

## Steps

0. **Pick up** — after checking entry authorization, existing human holds and access prerequisites, let `qa-backlog-status-update` move ready for qa → in qa under the permissions matrix. Preserve the attention label this invocation adds. An explicitly authorized resume reconciles an existing in-qa run first.
1. **Verify** — call `validation-qa-story-verify` with the Story/PR, expectation
   sources and test plan. It returns results without tracker effects.
2. **Record** — reconcile any existing QA result, then post the evidence summary
   as a `comment.add` write request to Publisher and add the attention label in the same request. Preserve human edits; inspect
   current state after uncertain writes before another attempt.
3. **Pass** — only when all required checks passed, apply the configured completion
   transition through `qa-backlog-status-update` only after the QA sign-off gate is satisfied. Otherwise retain in qa and report that results await human acceptance.
4. **Observed failure** — reconcile existing reports, delegate bug creation through
   `validation-qa-backlog-bug-create`, then apply the permitted returned transition.
   The parent dispatches each effect once; the verification helper does not.
5. **Blocked / not run** — report the reason; do not mark complete or create a Bug
   solely because verification could not run. If real defects were also observed,
   report them separately without presenting overall verification as complete.

A needs-attention label present at entry blocks workflow advancement unless an
explicit override was authorized. The label added by this selected invocation
remains for human review; existing status permissions continue to apply.

## Delegation

| Step | L3 skill |
|------|----------|
| Execute tests | `validation-qa-story-verify` |
| Bug create | `validation-qa-backlog-bug-create` → `po-backlog-delegate-publisher-issue-create` |
| Status | `qa-backlog-status-update` |
| Test plan edits | `qa-backlog-issue-update` |

## Rework loop

User sets story **In Progress** → re-run `delivery-dev-story-ship`.

## Checklist

- [ ] Test Plan executed with evidence
- [ ] Completion only after required checks pass; observed failures have source-linked reports
- [ ] Blocked/not-run checks retain an explicit gap rather than a false verdict
- [ ] QA summary comment on story

## Related

| Flow | When |
|------|------|
| `delivery-dev-story-ship` | Rework after `returned` |

Context routing: validation-story-qa-verify.
