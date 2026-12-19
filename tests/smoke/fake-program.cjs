'use strict';
// Stands in for git, gh and npm in the smoke tests. Notes the call in the file named by
// SMOKE_CALLS and refuses it: the assistants under test must not need any of these programs.
const [program, ...words] = process.argv.slice(2);
require('node:fs').appendFileSync(process.env.SMOKE_CALLS, JSON.stringify([program, words]) + '\n');
console.error(`${program} is not available in the smoke tests`);
process.exitCode = 1;
