'use strict';
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const jobs = ['scrum-base','agentic-scrum','sprintless-scrum'];
const tested = ['scrum-base','agentic-scrum'];
const build = process.argv[2] === 'build';
if (!['build', 'test'].includes(process.argv[2])) throw Error('Expected build or test');
const failures = [];
function run(folder, ...args) {
  const result = spawnSync(process.execPath, args, {cwd:path.join(root,folder), stdio:'inherit', timeout:900000, windowsHide:true});
  if (result.status !== 0) {
    if (result.error) console.error(result.error.message);
    failures.push([folder, ...args].join(' '));
    if (build) throw Error('Build failed in ' + folder);
  }
}
if (build) {
  for (const job of jobs) run('packages/' + job, 'scripts/rehash.cjs');
  run('.','scripts/embed-base.cjs');
} else {
  for (const job of tested) run('packages/' + job,'--test','--test-concurrency=3','tests/*.test.cjs');
  run('.','scripts/bind-professions.cjs','--check');
  run('.','--test','tests/*.test.cjs');
}
if (failures.length) {
  console.error('Failed:', failures);
  process.exitCode = 1;
}
