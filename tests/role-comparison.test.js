import test from 'node:test';
import assert from 'node:assert/strict';
import {rankRoles} from '../src/role-comparison.js';
import {roles,sampleResume} from '../src/skills.js';
import {compare} from '../src/engine.js';

test('ranks all six presets with same resume and direct engine parity',()=>{
 const ranked=rankRoles(sampleResume);
 assert.equal(ranked.length,roles.length);assert.equal(new Set(ranked.map(r=>r.id)).size,roles.length);
 for(const row of ranked)assert.equal(row.result.score,compare(sampleResume,row.job).score);
 for(let i=1;i<ranked.length;i++)assert((ranked[i-1].result.score??-1)>=(ranked[i].result.score??-1));
});
test('required gaps include learning and missing but not matched; no score goes last',()=>{
 const r=rankRoles('Python. Currently learning SQL.',[
 {id:'a',name:'Data',job:'Required skills\nPython, SQL, Docker.'},
 {id:'b',name:'Unknown',job:'Required: Klingon operating frameworks.'}
 ]);
 assert.equal(r[0].id,'a');assert.equal(r[1].result.score,null);
 assert.deepEqual(r[0].requiredGaps.map(s=>s.id).sort(),['docker','sql']);
});
test('empty input and user-selected custom role',()=>{
 assert.deepEqual(rankRoles(''),[]);
 const r=rankRoles('React and JavaScript',[{id:'custom',name:'My role',job:'React.'}]);
 assert.equal(r.length,1);assert.equal(r[0].result.counts.matched,1);
});
