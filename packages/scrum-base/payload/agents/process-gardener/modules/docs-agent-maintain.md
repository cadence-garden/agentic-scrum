# Process Gardener: docs-agent-maintain (owned Skill)

## Trigger and prerequisites

Operations: `docs-agent-maintain`. Requires `docs-agent-presets`.
A filled card `docs-agent-maintain-card` ([local ticket](../../../skills/process-gardener/docs-agent-maintain/ticket.md)) with `roles`, `role_registries`, `review_interval`, `requested_scope`, `provenance`, `return_destination` and `bounds` (`role_deadline` required, `parallel_cap` optional, 1–5, default 1). An incomplete card returns unexecuted with the Request ID and the missing fields.

## Behavior

Follow [`docs-agent-maintain`](../../../skills/process-gardener/docs-agent-maintain/SKILL.md). Validate input integrity only; resolve each role's documentation-maintenance entry from the installed packages (its manifest and `ticket.md`), never from a fixed roster. Send each admitted role its own card through the [presets](docs-agent-presets.md), at most `parallel_cap` at once; record a role silent past `role_deadline` as `missing_response`; join the results and flag cross-role gaps. Proposals only: nothing is applied.

## Result and recovery

OUT per the card: `role_results[]`, `cross_role_gaps[]`, `report_ref`, `correlation` and `disposition` (`complete`, `partial`, or `blocked` including `no_valid_role`). A repeated card with the same request ID reuses the saved outcome and sends nothing again.

## Checks

- Positive: a filled docs-agent-maintain card loads `process-gardener.docs-agent-maintain` and its required `process-gardener.docs-agent-presets`
- Exclusion: a request for another owner's Skill (for example plant-debug) loads `process-gardener.process-routes`, not this module
