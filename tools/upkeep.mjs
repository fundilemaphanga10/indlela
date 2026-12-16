// Weekly upkeep check, run by .github/workflows/upkeep.yml.
// 1. Which services are due for checking again?
// 2. Which source pages have stopped loading, or changed since last time?
// 3. Which reports from the public are still open?
// Writes the result to one GitHub issue. It opens when something needs doing and closes when nothing does.
// Try it without touching GitHub: node tools/upkeep.mjs --dry
import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
const dry=process.argv.includes('--dry'),root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');
const {SV,S,CONFIG}=new Function(read('config.js')+read('geo.js')+read('services.js')+';return{SV,S,CONFIG}')();
const gh=(...a)=>execFileSync('gh',a,{encoding:'utf8'}),TITLE='Upkeep: things to check',DAY=864e5,now=Date.now();
// Memory from last week is kept in a hidden comment inside the issue.
const all=dry?[]:JSON.parse(gh('issue','list','--state','all','--limit','200','--json','number,title,body,state,author'));
const mine=all.find(i=>i.title===TITLE&&/^(app\/)?github-actions(\[bot\])?$/.test(i.author.login));let mem={};
try{mem=JSON.parse(Buffer.from(mine.body.match(/<!--state:([\w+/=]+)-->/)[1],'base64'))}catch{}
const due=[],soon=[],none=[];
for(const[k,v]of Object.entries(SV)){const d=Math.round((new Date(v.on).getTime()+CONFIG.reviewDays*DAY-now)/DAY);if(d<0)due.push(`- [ ] **${v.n}** (\`${k}\`): ${-d} days overdue, last checked ${v.on}`);else if(d<=14)soon.push(`- [ ] ${v.n} (\`${k}\`): due in ${d} days`);if(!v.ok)none.push(v.n)}
const used={};for(const v of Object.values(SV))for(const s of v.s)(used[s]??=[]).push(v.n);
// News articles do not change in a useful way, so only official pages are compared.
const official=u=>/(^|\.)(gov\.sz|ers\.org\.sz|eswatinitradeportal\.com|eswatinihighcommissionlondon\.org\.uk)$/.test(new URL(u).hostname);
const changed=[],dead=[],unread=[],next={};
await Promise.all(Object.keys(used).map(async k=>{const[name,url]=S[k],old=mem[k]||{};let hash=old.h,fail=0,why='';
 try{const r=await fetch(url,{signal:AbortSignal.timeout(45000),headers:{'user-agent':'Indlela upkeep check (+'+CONFIG.repo+')'}});
  if([404,410].includes(r.status))throw Error('page not found');
  if(r.status>=500)throw Error('server error '+r.status);
  if(r.ok&&official(url)){const b=Buffer.from(await r.arrayBuffer()),t=/html/.test(r.headers.get('content-type')||'')?b.toString().replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi,' ').replace(/<!--[\s\S]*?-->|<[^>]+>/g,' ').replace(/&\w+;/g,' ').replace(/\b[0-9a-f]{16,}\b/gi,'').replace(/\s+/g,' ').trim():b;
   hash=crypto.createHash('sha256').update(t).digest('hex').slice(0,16);if(old.h&&old.h!==hash)changed.push(`- [ ] [${name}](${url}) changed. Check: ${used[k].join(', ')}`)}
 }catch(e){fail=(old.f||0)+1;why=e.name==='TimeoutError'?'did not answer':e.cause?.code||e.cause?.message||e.message;console.log('could not read',k,url,why)}
 // Government sites are often down for a while, so wait for three failed weeks before raising it.
 if(fail>=3||(fail&&why==='page not found'))dead.push(`- [ ] [${name}](${url}): ${why}, ${fail} week${fail>1?'s':''} running. Used by: ${used[k].join(', ')}`);
 else if(fail)unread.push(`- [${name}](${url}): ${why}`);
 next[k]={h:hash,f:fail}}));
// A change stays listed until someone updates the service's 'on' date.
const reports=all.filter(i=>i.state==='OPEN'&&/^(Change|Confirmed):/.test(i.title)).map(i=>`- [ ] #${i.number}`);
const part=(h,a)=>a.length?`\n### ${h}\n${a.sort().join('\n')}\n`:'';
// Each remembered change is [line, date first seen].
const today=new Date(now).toISOString().slice(0,10),seen=changed.map(l=>[l,today]);
for(const[l,d]of mem._c||[])if(!changed.includes(l)&&Object.values(SV).some(v=>l.includes(v.n)&&v.on<=d)){changed.push(l);seen.push([l,d])}
next._c=seen;const total=due.length+changed.length+dead.length+reports.length;
const body=`${total?'These need a person to look at them.':(unread.length?'Nothing found, but some pages could not be read. See below.':'Nothing needs doing this week.')} Checked ${new Date(now).toISOString().slice(0,10)}. How this works: [UPKEEP.md](${CONFIG.repo}/blob/main/UPKEEP.md).
${part('Reports from the public',reports)}${part('Official pages that changed',changed)}${part('Overdue for checking',due)}${part('Pages that no longer load',dead)}${part('Could not be read this week, so changes there would be missed',unread)}${part('Coming up in the next two weeks',soon)}
### Confirmed by an office
${Object.keys(SV).length-none.length} of ${Object.keys(SV).length}.${none.length?' Still to confirm: '+none.join(', ')+'.':''}
<!--state:${Buffer.from(JSON.stringify(next)).toString('base64')}-->`;
if(dry){console.log(body.replace(/<!--state.*/,''));process.exit()}
fs.writeFileSync('/tmp/body.md',body);
if(!mine){if(total)console.log(gh('issue','create','--title',TITLE,'--body-file','/tmp/body.md'));else{const u=gh('issue','create','--title',TITLE,'--body-file','/tmp/body.md').trim();gh('issue','close',u.split('/').pop());console.log(u)}}
else{const n=String(mine.number);gh('issue','edit',n,'--body-file','/tmp/body.md');if(total&&mine.state!=='OPEN')gh('issue','reopen',n,'--comment',`${total} thing${total>1?'s need':' needs'} checking.`);if(!total&&mine.state==='OPEN')gh('issue','close',n);console.log('updated #'+n,total,'to do')}
