'use strict';
const sdk = require('@cadence-garden/assistant-base/resources').createPackage({directory: __dirname, dependencies: [require('@cadence-garden/scrum-core'), require('@cadence-garden/gardener/layer'), require('@cadence-garden/assistant-base')]});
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
