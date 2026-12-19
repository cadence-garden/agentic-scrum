Doc: Board standard · Scrum addition · Extends: Board standard (Scrum Core)

# Board standard · Scrum addition

Scrum profile addition to the process-neutral Board standard of Scrum Core. Read that standard, its field standards and its view standards first; nothing here overrides them.

**Single source.** The Scrum board is the preset `.cadence/scrum/presets/github-board-preset.json` in this package. This page only explains it; when the two disagree, the preset wins.

- **Sprint** is an **ITERATION** field; every Scrum Flow selects the current Sprint as `@current`.
- **Work type** (SINGLE_SELECT) classifies items; the Scrum board has no Issue Type field and no Sprint Record option.
- **SP** (NUMBER) holds story points; **Status** (SINGLE_SELECT) carries Todo, Sprint Backlog, In Progress, PR, Ready for QA, QA, Returned and Done.
- Views: **Bugs**, **Backlog**, **Spikes**, **Approved spikes**, **Epics**, **Refinement**, **Planning** and **Needs attention**, with the filters, columns and sorting the preset defines.

The Scrum board has no Lane or Backlog Window field and no grouping by Backlog Window. Those fields described one installation's captured board; installation data stays in the consuming project.

