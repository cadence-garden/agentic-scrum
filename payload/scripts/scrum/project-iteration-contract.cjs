'use strict';
// Source-checkout forwarding; dependency owns installed behavior.
const foundation=require(require('@cadence-garden/assistant-base').resource('scripts/lib/project-iteration-contract.cjs'));
module.exports={...foundation,normalizeDefinition:value=>foundation.normalizeDefinition({duration:14,...value}),planIterationField:input=>foundation.planIterationField({...input,definition:{duration:14,...input.definition}})};
