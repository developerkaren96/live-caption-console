import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('deduplicates and bounds caption history',()=>{const a={sequence:1,time:0,text:'Hi'},b={sequence:2,time:1,text:'Bye'};assert.deepEqual(core.appendCaption([a],a),[a]);assert.deepEqual(core.appendCaption([a],b,1),[b]);});
test('search is case insensitive',()=>assert.equal(core.filterCaptions([{sequence:1,time:0,text:'Hello'}],' HEL ')[0].text,'Hello'));
