'use strict';
const assistantBase=require('@cadence-garden/assistant-base');
const {createViewReplacement}=require(assistantBase.resource('scripts/lib/github-view-replacement.cjs'));
const {verifyGitHubBoardPreset}=require('./github-board-preset.cjs');
module.exports=createViewReplacement({verifyCompiled:verifyGitHubBoardPreset});
