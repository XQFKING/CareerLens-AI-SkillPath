import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateSkills,EVALUATION_CASES} from '../src/evaluation.js';
import {SKILLS} from '../src/skills.js';

test('synthetic benchmark spans catalog with unique labels and intentionally difficult cases',()=>{
  const labelIds=new Set(SKILLS.map(s=>s.id));
  assert(EVALUATION_CASES.length>=40);
  assert.equal(new Set(EVALUATION_CASES.map(c=>c.id)).size,EVALUATION_CASES.length);
  const covered=new Set(EVALUATION_CASES.flatMap(c=>c.expected));
  assert.equal(covered.size,SKILLS.length);
  for (const {text,expected} of EVALUATION_CASES) {
    assert(text.trim());
    assert.equal(new Set(expected).size,expected.length);
    assert(expected.every(id=>labelIds.has(id)));
  }
  assert(EVALUATION_CASES.some(c=>c.expected.length===0));
});

test('micro metrics are computed from actual predictions versus separately specified labels',()=>{
  const result=evaluateSkills([
    {id:'one',text:'Python, SQL',expected:['python','java']},
    {id:'two',text:'Docker',expected:['docker']},
    {id:'three',text:'No experience with Python.',expected:[]}
  ]);
  const expectedTotal=3*SKILLS.length;
  assert.equal(result.tp,2);
  assert.equal(result.fp,1);
  assert.equal(result.fn,1);
  assert.equal(result.tn,expectedTotal-4);
  assert.equal(result.precision,2/3);
  assert.equal(result.recall,2/3);
  assert.equal(result.f1,2/3);
  assert.equal(result.accuracy,(expectedTotal-2)/expectedTotal);
  assert.equal(result.exactMatch,2/3);
  assert.deepEqual(result.cases[0].fp,['sql']);
  assert.deepEqual(result.cases[0].fn,['java']);
  assert.equal(result.rows.find(r=>r.id==='java').support,1);
  assert.equal(result.rows.find(r=>r.id==='java').recall,0);
  assert.equal(result.rows.find(r=>r.id==='python').precision,1);
});

test('full benchmark is deterministic, has realistic errors and conserves every label decision',()=>{
  const result=evaluateSkills();
  assert.deepEqual(result,evaluateSkills());
  assert.equal(result.tp+result.fp+result.fn+result.tn,result.caseCount*result.labelCount);
  assert.equal(result.rows.length,SKILLS.length);
  assert.equal(result.cases.length,EVALUATION_CASES.length);
  assert(result.fp>0);
  assert(result.fn>0);
  assert(result.f1>0&&result.f1<1);
  assert.equal(result.tp+result.fn,EVALUATION_CASES.reduce((n,c)=>n+c.expected.length,0));
});

test('undefined metrics and empty evaluation are explicit, not misleading zeros',()=>{
  const result=evaluateSkills([]);
  for(const metric of ['precision','recall','f1','accuracy','exactMatch']) assert.equal(result[metric],null);
  assert.equal(result.caseCount,0);
  assert.throws(()=>evaluateSkills([{id:'bad',text:'test',expected:['not-in-catalog']}]),/outside skill catalog/);
});
