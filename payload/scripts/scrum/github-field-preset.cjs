'use strict';
const assistantBase=require('@cadence-garden/assistant-base');
const {createFieldPreset}=require(assistantBase.resource('scripts/lib/github-field-preset.cjs'));
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const board=require('../../.cadence/scrum/presets/github-board-preset.json');
const workType=require('../../.cadence/scrum/presets/github-work-type-preset.json');
const specifications=board.fields.filter(f=>['SINGLE_SELECT','NUMBER'].includes(f.dataType)).map(f=>f.presetRef?{name:f.name,dataType:f.dataType,options:structuredClone(workType.options),optionAliases:structuredClone(workType.optionAliases),aliasEvidence:workType.aliasEvidence}:structuredClone(f));
module.exports=createFieldPreset({sourceRef:`.cadence/scrum/presets/github-board-preset.json@${fingerprint(board)};work-type:${fingerprint(workType)}`,specifications,classificationMapping:{fieldName:workType.name,aliases:['type','kind']}});
