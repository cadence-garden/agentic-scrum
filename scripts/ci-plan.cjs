'use strict';
// Which jobs of ci.yml a run needs. It names what it leaves out, on the page of the run and as a notice.
// Usage: node scripts/ci-plan.cjs all               everything: on main, so also before a release
//        node scripts/ci-plan.cjs since <commit>    what the changes since then touch: in a pull request
// The job `test` is not in the plan: it always runs, whole.
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

const JOBS = ['test-windows', 'smoke-linux', 'smoke-windows', 'complete-answers', 'release-rehearsal'];
// The first line that fits a changed file counts. A file that no line names needs everything.
const NEEDS = [
  [/^packages\/[^/]+\/CONTRIBUTING\.md$/, []],
  [/^packages\/[^/]+\/README\.md$/, ['release-rehearsal']], // it is in the published package
  [/^scripts\/release-rehearsal\.cjs$|^\.github\/workflows\/publish\.yml$/, ['release-rehearsal']],
  [/^(README|CONTRIBUTING|AGENTS|CLAUDE)\.md$|^(LICENSE|NOTICE|\.gitignore|\.github\/identity\.json)$|^scripts\/(english-only|identity-check)\.cjs$/, []]
];
function plan(files) {
  const because = files.map(file => [file, (NEEDS.find(([fits]) => fits.test(file)) ?? [, JOBS])[1]]);
  const jobs = JOBS.filter(job => because.some(([, needs]) => needs.includes(job)));
  return {jobs, left: JOBS.filter(job => !jobs.includes(job)), because};
}

function main([mode, base, ...more]) {
  if (more.length || !(mode === 'all' ? base === undefined : mode === 'since' && /^[0-9a-f]{40}$/.test(base ?? ''))) throw Error('usage: all | since <commit, 40 signs>');
  const files = mode === 'all' ? [] : execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base + '...HEAD'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);
  const {jobs, left, because} = mode === 'all' ? {jobs: JOBS, left: [], because: []} : plan(files);
  const page = ['## Jobs of this run', '',
    mode === 'all' ? 'Everything runs.' : `Only what the changes since \`${base.slice(0, 8)}\` touch. Everything runs on \`main\`, and so before a release.`, '',
    `**Runs:** ${['test', ...jobs].join(', ')}`, '', `**Left out:** ${left.join(', ') || 'nothing'}`, '',
    ...because.map(([file, needs]) => `- \`${file}\`: ${needs.length === JOBS.length ? 'everything' : needs.join(', ') || 'only what always runs'}`), ''].join('\n');
  console.log(page);
  if (left.length && process.env.GITHUB_ACTIONS) console.log('::notice title=Left out in this run::' + left.join(', '));
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, page + '\n');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, JOBS.map(job => `${job}=${jobs.includes(job)}\n`).join(''));
}
module.exports = {JOBS, plan};
if (require.main === module) try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
