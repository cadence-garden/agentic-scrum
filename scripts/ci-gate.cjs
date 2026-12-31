'use strict';
// The last word of a required job that stands for others: green only when each of them is green,
// or was left out because the plan (ci-plan.cjs) said so. Anything else is red, also a plan that failed.
// Usage: NEEDS='${{ toJSON(needs) }}' node scripts/ci-gate.cjs
function problems({plan, ...jobs}) {
  if (!Object.keys(jobs).length) return ['no job to stand for'];
  return [
    ...(plan?.result === 'success' ? [] : [`plan: ${plan?.result}`]),
    ...Object.entries(jobs).filter(([name, {result}]) => result !== 'success' && !(result === 'skipped' && plan?.outputs?.[name] === 'false')).map(([name, {result}]) => `${name}: ${result}`)
  ];
}
module.exports = {problems};
if (require.main === module) {
  const needs = JSON.parse(process.env.NEEDS), wrong = problems(needs);
  for (const [name, {result}] of Object.entries(needs)) console.log(`${name}: ${result === 'skipped' ? 'left out' : result}`);
  if (wrong.length) { console.error('Not green: ' + wrong.join(', ')); process.exitCode = 1; }
}
