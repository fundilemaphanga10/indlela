// Run before publishing: node tools/check.mjs
// Opens every service with every combination of options and looks for mistakes.
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const {SV,S,GEO,CONFIG,CATS,SS,PAGES,HOME}=new Function(read('config.js')+read('geo.js')+read('services.js')+read('siswati.js')+read('pages.js')+';return{SV,S,GEO,CONFIG,CATS,SS,PAGES,HOME}')();
const bad=[];let n=0;const todo={};
const said=new Set([...CATS,CONFIG.tagline]),say=s=>s&&(SS[s]?said.add(s):s.split(/(?<=[.?!]) /).forEach(x=>said.add(x)));
const combos=o=>o.reduce((a,[,c])=>a.flatMap(x=>c.map((_,i)=>[...x,i])),[[]]);
for(const[k,v]of Object.entries(SV)){
 if(!CATS[v.cat])bad.push(k+': unknown group');if(!/^\d{4}-\d\d-\d\d$/.test(v.on)||isNaN(new Date(v.on))||new Date(v.on)>new Date(Date.now()+864e5))bad.push(k+': "on" must be a past date like 2026-12-16');
 say(v.n);say(v.online);for(const[l,c]of v.o){say(l);c.forEach(say)}
 for(const s of v.s)if(!S[s])bad.push(`${k}: unknown source "${s}"`);
 for(const c of combos(v.o)){n++;
  for(const x of v.f(c)){[x.k,x.place,x.d,x.warn,...x.items.map(m=>m[0])].forEach(say);
   if(!x.k||!x.d||!x.q)bad.push(`${k} ${c}: a stop is missing its name, description or map search`);
   if(x.at!=='near')for(const t of x.at)if(!GEO.towns[t])bad.push(`${k} ${c}: unknown town "${t}"`);
   for(const m of x.items){if(typeof m[0]!=='string'||!m[0])bad.push(`${k} ${c}: empty item in ${x.k}`);if(m.length>1&&m[1]!==null&&!(Number.isFinite(m[1])&&m[1]>=0))bad.push(`${k} ${c}: bad fee for "${m[0]}"`);if(m[1]===null)(todo[v.n]??=new Set).add(m[0])}}}}
for(const k in SV)if(PAGES.filter(p=>p.s==k&&!p.o).length!=1)bad.push(k+': needs exactly one page in pages.js without options');
for(const p of[...PAGES,HOME]){say(p.n);if(p.t.length>60)bad.push('Title is over 60 letters: '+p.t);if(p.d.length>155)bad.push('Description is over 155 letters: '+p.d);
 if(p==HOME)continue;if(!SV[p.s])bad.push(p.u+': unknown service');if(!/^[a-z][a-z-]+$/.test(p.u)||/^(streets|icons|tools)$/.test(p.u)||PAGES.filter(q=>q.u==p.u).length>1)bad.push(p.u+': address must be unique, small letters and hyphens');
 for(const i in p.o||{})if(!SV[p.s].o[i]?.[1][p.o[i]])bad.push(p.u+': unknown option');}
const page=read('tools/template.html')+read('app.js')+read('view.js');for(const m of page.matchAll(/(?<![\w.])t\('((?:[^'\\]|\\.)+)'/g))said.add(m[1].replace(/\\u2019/g,'\u2019'));
for(const m of page.matchAll(/ data-t(?=[ >])[^>]*>([^<]+)</g))said.add(m[1]);
// Every number and {filled-in} word in the English must also be in the siSwati, and the other way round.
const marks=s=>(s.match(/\{\w+\}|\d+(?:,\d{3})*/g)||[]).sort().join(' ');
const miss=[...said].filter(s=>!SS[s]);if(miss.length)console.log('No siSwati yet (shows in English):\n  '+miss.join('\n  '));
for(const[e,s]of Object.entries(SS))if(marks(e)!==marks(s))bad.push('siSwati numbers do not match the English: '+e);
for(const t in GEO.towns)if(!fs.existsSync(new URL('../streets/'+t.toLowerCase().replace(/[^a-z]/g,'')+'.json',import.meta.url)))bad.push('No street file for '+t);
console.log(`${CONFIG.name}: ${Object.keys(SV).length} services, ${n} combinations`);
console.log(`siSwati: ${said.size-miss.length} of ${said.size} phrases, ${CONFIG.siswati?'shown to everyone':'hidden until checked'}`);
console.log('Not yet confirmed by an office:',Object.values(SV).filter(v=>!v.ok).map(v=>v.n).join('; ')||'none');
for(const[k,v]of Object.entries(todo))console.log('Fee to find out:',k,'-',[...v].join(', '));
if(bad.length){console.error('\nProblems:\n'+[...new Set(bad)].join('\n'));process.exit(1)}
console.log('No problems found.');
