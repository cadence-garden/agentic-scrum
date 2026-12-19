#!/usr/bin/env node
'use strict';
const plant = require('../index.cjs');

const [command = 'info', argument] = process.argv.slice(2);
try {
  if (command === 'info') console.log(JSON.stringify({name:plant.name, version:plant.version, root:plant.root, manifestVersion:plant.manifest().schemaVersion}, null, 2));
  else if (command === 'scrum-master') {
    const runner = require(plant.resource('scripts/scrum/scrum-master-runner.cjs'));
    runner.main(process.argv.slice(3));
  }
  else if (command === 'path') console.log(argument ? plant.resource(argument) : plant.root);
  else if (command === 'verify') {
    const result = plant.verify(); console.log(JSON.stringify(result, null, 2)); process.exitCode = result.valid ? 0 : 1;
  } else throw new Error('Usage: cadence-plant [info | path [resource] | verify | scrum-master <operation> <config> [event-id]]');
} catch (error) {console.error(error.message); process.exitCode = 1;}
