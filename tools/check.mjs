// Run before publishing: node tools/check.mjs
// Opens every service with every combination of options and looks for mistakes.
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const {SV,S,GEO,CONFIG,CHECKED}=new Function(read('config.js')+read('geo.js')+read('services.js')+';return{SV,S,GEO,CONFIG,CHECKED}')();
const bad=[];let n=0;const todo={};
const combos=o=>o.reduce((a,[,c])=>a.flatMap(x=>c.map((_,i)=>[...x,i])),[[]]);
for(const[k,v]of Object.entries(SV)){
 for(const s of v.s)if(!S[s])bad.push(`${k}: unknown source "${s}"`);
 for(const c of combos(v.o)){n++;
  for(const x of v.f(c)){
   if(!x.k||!x.d||!x.q)bad.push(`${k} ${c}: a stop is missing its name, description or map search`);
   if(x.at!=='near')for(const t of x.at)if(!GEO.towns[t])bad.push(`${k} ${c}: unknown town "${t}"`);
   for(const m of x.items){if(typeof m[0]!=='string'||!m[0])bad.push(`${k} ${c}: empty item in ${x.k}`);if(m.length>1&&m[1]!==null&&!(Number.isFinite(m[1])&&m[1]>=0))bad.push(`${k} ${c}: bad fee for "${m[0]}"`);if(m[1]===null)(todo[v.n]??=new Set).add(m[0])}}}}
for(const t in GEO.towns)if(!fs.existsSync(new URL('../streets/'+t.toLowerCase().replace(/[^a-z]/g,'')+'.json',import.meta.url)))bad.push('No street file for '+t);
console.log(`${CONFIG.name}: ${Object.keys(SV).length} services, ${n} combinations, checked online ${CHECKED}`);
console.log('Not yet confirmed by an office:',Object.values(SV).filter(v=>!v.ok).map(v=>v.n).join('; ')||'none');
for(const[k,v]of Object.entries(todo))console.log('Fee to find out:',k,'-',[...v].join(', '));
if(bad.length){console.error('\nProblems:\n'+[...new Set(bad)].join('\n'));process.exit(1)}
console.log('No problems found.');
