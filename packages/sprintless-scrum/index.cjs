'use strict';
// Scrum Base under the name of this process. Its own Flows and settings are still to come.
module.exports = require('@cadence-garden/assistant-base/resources').createPackage({directory: __dirname, dependencies: [require('./scrum-base/index.cjs'), require('@cadence-garden/gardener/layer'), require('@cadence-garden/assistant-base')]});
