'use strict';
const assistantBase=require('@cadence-garden/assistant-base');
const {createLabelPreset}=require(assistantBase.resource('scripts/lib/github-label-preset.cjs'));
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const preset=require('../../.cadence/scrum/presets/github-label-preset.json');
module.exports=createLabelPreset({sourceRef:`.cadence/scrum/presets/github-label-preset.json@${fingerprint(preset)}`,preset});
