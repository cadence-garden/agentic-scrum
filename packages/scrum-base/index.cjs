'use strict';
// The library packages whose templates the roles extend; `developer` first, because others build on it.
const LIBRARY = ['developer', 'architect', 'backend-dev', 'business-analyst', 'code-reviewer', 'frontend-dev', 'product-manager', 'project-manager', 'qa-engineer'];
function load(name, reason) {
  const pack = '@cadence-garden/' + name;
  try { return require(pack); }
  catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND' || !error.message.startsWith(`Cannot find module '${pack}'`)) throw error;
    throw Error(`The package ${pack} is missing. ${reason} Install it: npm install ${pack}`);
  }
}
const library = LIBRARY.map(name => load(name, 'Scrum roles extend its template, so none of them can start.'));
const publisher = load('publisher', 'Scrum roles hand it every write outside of the project, so none of them can start.');
const sdk = require('@cadence-garden/assistant-base/resources').createPackage({directory: __dirname, dependencies: [...library, require('@cadence-garden/assistant-base/toolshed'), publisher, require('@cadence-garden/gardener/layer')]});
function assertDirectContext({profile = 'legacy'} = {}) {
  if (!['legacy', 'contextual'].includes(profile)) throw Error('Unsupported context profile: ' + profile);
  const required = ['roles', 'resolveConduct', 'resolveContext', 'resolveRole', 'effectiveCapabilities', 'renderHostAdapters', 'planRetirement', 'applyRetirement'];
  const missing = required.filter(name => typeof sdk[name] !== 'function');
  if (missing.length) throw Error('Unsupported direct context API; a compatible @cadence-garden/assistant-base is required. Missing: ' + missing.join(', '));
  if (profile === 'contextual' && (typeof sdk.resolveInterface !== 'function' || !sdk.manifest().contextualOwners?.some(owner => owner.profile?.version === 1))) throw Error('Unsupported contextual API; a compatible released @cadence-garden/assistant-base is required.');
  if (profile === 'contextual' && sdk.contextualRepresentationVersion !== 1) throw Error('Scoped contextual representations require the paired @cadence-garden/assistant-base release.');
  return true;
}
module.exports = Object.freeze({...sdk, assertDirectContext});
