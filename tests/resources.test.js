import test from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS } from '../src/skills.js';
import { resourcesById,getResources } from '../src/resources.js';

test('resource catalog covers the exact set of recognized skills',()=>{
  assert.deepEqual(Object.keys(resourcesById).sort(),SKILLS.map(s=>s.id).sort());
  for(const skill of SKILLS){
    const resources=getResources(skill.id);
    assert(Array.isArray(resources)&&resources.length>=1,`no resources for ${skill.id}`);
    assert(resources===resourcesById[skill.id]);
  }
});

test('resource items are complete, unique HTTPS destinations',()=>{
  for(const [id,items] of Object.entries(resourcesById)){
    const urls=new Set();
    for(const item of items){
      for(const field of ['title','url','provider','kind']){
        assert.equal(typeof item[field],'string',`${id}: ${field}`);
        assert(item[field].trim(),`${id}: blank ${field}`);
      }
      const url=new URL(item.url);
      assert.equal(url.protocol,'https:');
      assert(url.hostname.includes('.'));
      assert(!url.username&&!url.password);
      assert(!urls.has(item.url));
      urls.add(item.url);
    }
  }
});

test('custom and unknown skills have no invented resource',()=>{
  for(const id of ['custom-0','not-a-catalog-skill','constructor','__proto__',null]){
    assert.deepEqual(getResources(id),[]);
  }
});
