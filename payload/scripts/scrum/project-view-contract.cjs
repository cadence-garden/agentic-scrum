'use strict';
// Source-checkout forwarding; dependency owns installed behavior.
const foundation=require(require('@cadence-garden/assistant-base').resource('scripts/lib/project-view-contract.cjs'));
module.exports={...foundation,planBacklogGrouping:input=>{
 const implicit=input.choice===undefined;
 const custom=implicit&&input.view?.groupByFieldIds?.length&&input.view.groupByFieldIds.some(id=>id!==input.bindings?.iteration);
 const result=foundation.planBacklogGrouping({fieldTypes:{iteration:'ITERATION'},...input,choice:implicit?(custom?undefined:{field:'iteration',unassigned:'last'}):input.choice});
 return {...result,source:implicit?'default':result.source};
}};
