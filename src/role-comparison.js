import {compare} from './engine.js';
import {roles} from './skills.js';

export function rankRoles(resume, roleList=roles){
  if(!String(resume??'').trim())return [];
  if(resume.length>80000)throw Error('Use a résumé up to 80,000 characters.');
  return roleList.filter(r=>typeof r.job==='string'&&r.job.trim()).map(r=>{
    const result=compare(resume,r.job);
    const requiredGaps=result.skills.filter(s=>s.priority==='required'&&s.status!=='mentioned');
    const gaps=result.skills.filter(s=>s.status!=='mentioned');
    return {...r,result,requiredGaps,gaps};
  }).sort((a,b)=>(b.result.score??-1)-(a.result.score??-1)||a.requiredGaps.length-b.requiredGaps.length||a.name.localeCompare(b.name));
}
