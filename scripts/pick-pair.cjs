'use strict';
// Which commit of a second repository this run is tested with. A change that needs both uses one branch name in both.
// Usage: node scripts/pick-pair.cjs <owner/repository>
// The branch counts in the pull request, and also on main after the merge, as long as the other side is not merged:
// so main stays green between the two merges. A branch that main of the other side already holds is over: then main counts.
// It needs only git and no sign-in. A merge is a fast-forward and the branch stays, so on main the merged branch is the
// one that ends at the commit of the run. The answer is one exact commit, the same for every job of the run.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync, spawnSync} = require('node:child_process');

// heads(repository) gives a map from branch to commit; holds(repository, main, commit) says if main has the commit.
function pick(other, {own, sha, head}, {heads, holds}) {
  const there = heads(other), main = there.get('main'), onMain = why => ({commit: main, why: `main, ${why}`});
  if (!main) throw Error(`${other} has no branch main`);
  const names = head ? [head] : [...heads(own)].filter(([name, commit]) => commit === sha && name !== 'main').map(([name]) => name);
  const both = names.filter(name => name !== 'main' && there.has(name));
  if (!names.length) return onMain('no other branch ends at this commit');
  if (!both.length) return onMain(`${names.join(' and ')} not found there`);
  if (both.length > 1) return onMain(`because more than one branch fits: ${both.join(', ')}`);
  const commit = there.get(both[0]);
  return holds(other, main, commit) ? onMain(`which already holds ${both[0]}`) : {commit, why: `${both[0]}, the branch of ${head ? 'this' : 'the merged'} pull request`};
}

const address = repository => `https://github.com/${repository}`;
const options = {encoding: 'utf8', timeout: 120000, maxBuffer: 1 << 26, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}};
const git = (...args) => execFileSync('git', args, options);
const heads = repository => new Map(git('ls-remote', '--heads', address(repository)).split('\n').filter(Boolean).map(line => {
  const [commit, ref] = line.trim().split('\t'); return [ref.slice('refs/heads/'.length), commit];
}));
// Only the history is fetched, into a folder of its own.
function holds(repository, main, commit) {
  const room = fs.mkdtempSync(path.join(os.tmpdir(), 'pair-'));
  try {
    git('init', '-q', '--bare', room);
    git('-C', room, 'fetch', '-q', '--no-tags', '--filter=blob:none', address(repository), main, commit);
    const {status, stderr} = spawnSync('git', ['-C', room, 'merge-base', '--is-ancestor', commit, main], options);
    if (status !== 0 && status !== 1) throw Error(`git could not compare ${commit} with main: ${stderr}`);
    return status === 0;
  } finally { fs.rmSync(room, {recursive: true, force: true}); }
}

function main(other) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(other ?? '')) throw Error('usage: <owner/repository>');
  const {commit, why} = pick(other, {own: process.env.GITHUB_REPOSITORY, sha: process.env.GITHUB_SHA, head: process.env.HEAD_REF}, {heads, holds}), line = `Tested with ${other} at ${commit} (${why}).`;
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + '\n\n');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `commit=${commit}\n`);
}
module.exports = {pick};
if (require.main === module) {
  try { main(process.argv[2]); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
