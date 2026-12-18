{const $=i=>document.getElementById(i);
const STAT=[...document.querySelectorAll('[data-t]')].map(e=>[e,e.textContent]);
try{const j=JSON.parse(localStorage.getItem('szmap'));if(j&&SV[j.s]&&GEO.towns[j.t])st=j}catch(e){}
const own=self===top;
// The home page address. It is worked out once, because the address bar changes as people switch service.
const ROOT=new URL(document.documentElement.dataset.root,document.baseURI).href;
const visit=p=>{st.s=p.s;const o=opts();if(p.o)for(const i in p.o)o[i]=p.o[i];st.o[st.s]=o;if(pageOf()!=p)st.o[st.s]=[]};
// Reads the address: /passport/#manzini. Older links such as /#passport-manzini still work.
const readUrl=()=>{const p=own&&PAGES.find(p=>location.href.startsWith(ROOT+p.u+'/')),h=location.hash.slice(1).split('-'),old=!p&&Object.hasOwn(SV,h[0]);
 if(p)visit(p);else if(old)st.s=h[0];const w=Object.keys(GEO.towns).find(t=>slug(t)==h.at(-1));if(w)st.t=w;return p||old||w};
const here=()=>ROOT+pageOf().u+'/#'+slug(st.t);readUrl();
function draw(){
 const focus=document.activeElement?.id,v=view(ROOT);
 for(const k of['pick','sum','stops','src','online','docs','rep','all'])$(k).innerHTML=v[k];
 $('ok').className=v.late?'warn':SV[st.s].ok?'':'no';$('ok').textContent=v.ok;$('pt').textContent=v.pt;$('po').textContent=v.po;
 const url=here();$('wa').href='https://wa.me/?text='+encodeURIComponent(t('{service} in Eswatini: offices, documents and fees.',{service:tr(svName())})+' '+t('This is not a government website.')+' '+url);$('link').dataset.u=url;
 if(own)document.title=location.href.split(/[?#]/)[0]==ROOT?HOME.t:pageOf().t;
 map(v.P);count();save();if(focus&&$(focus))$(focus).focus({preventScroll:true});
}
const count=()=>{const a=[...document.querySelectorAll('.c input')];$('done').textContent=a.filter(x=>x.checked).length+'/'+a.length};
const save=()=>{try{localStorage.setItem('szmap',JSON.stringify(st))}catch(e){}};
const KM=540/111.2,svg=$('svg'),esc=t=>t.replace(/'/g,'&#39;'),names=a=>a.length>1?L2=='ss'?a.join(', '):a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];
const MIN=3.2;
let V,mode='all',P0=[],close=[],raf,moved=0;const ST={};
const box=()=>{const b=svg.getBoundingClientRect();return{w:b.width||300,h:b.height||400,x:b.left,y:b.top}};
const maxU=()=>{const b=box();return Math.max(GEO.w/b.w,GEO.h/b.h)},minU=()=>{const b=box();return MIN/Math.min(b.w,b.h)};
// a view is a centre point plus u, the map units per screen pixel
const all=()=>({x:GEO.w/2,y:GEO.h/2,u:maxU()});
const lim=v=>{const m=maxU(),u=Math.min(m,Math.max(minU(),v.u));if(u>=m*.999)return all();const c=(p,n)=>Math.min(n,Math.max(0,p));return{x:c(v.x,GEO.w),y:c(v.y,GEO.h),u}};
const fitP=(p,min)=>{const b=box(),X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);return lim({x:(x0+x1)/2,y:(y0+y1)/2,u:Math.max((x1-x0)/(b.w-(b.w<450?120:200)),(y1-y0)/(b.h-130),min/Math.min(b.w,b.h))})};
const pos=x=>x.p||GEO.towns[x.town];
const fit=ts=>fitP(ts.flatMap(t=>{const q=P0.filter(x=>x.town==t).map(pos);return q.length?q:[GEO.towns[t]]}),30);
const town=t=>fitP([...P0.filter(x=>x.town==t).map(pos),GEO.towns[t]],7);
const route=()=>[...new Set([st.t,...P0.map(x=>x.town)])];
const go=(v,m)=>{mode=m;v=lim(v);cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion:reduce)').matches){V=v;return over()}const a=V,t0=performance.now();const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/450)),e=1-(1-k)**3,q=(v.u/a.u)**e,z=Math.abs(v.u-a.u)<1e-9?e:(a.u*q-a.u)/(v.u-a.u);V={x:a.x+(v.x-a.x)*z,y:a.y+(v.y-a.y)*z,u:a.u*q};over(k<1);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
const zoom=(k,px,py)=>{const b=box(),dx=px==null?0:px-b.x-b.w/2,dy=py==null?0:py-b.y-b.h/2,u=Math.min(maxU(),Math.max(minU(),V.u/k));return{x:V.x+dx*(V.u-u),y:V.y+dy*(V.u-u),u}};
function map(P){P0=P;cancelAnimationFrame(raf);
 const rt=[...new Set(P.map(x=>x.town))];close=rt.filter(t=>rt.some(q=>t!=q&&dist(t,q)<75));
 $('zfit').hidden=route().length<2;
 $('zfit').textContent=close.length==2?t('{towns}, {km} km apart',{towns:names(close),km:Math.round(dist(...close)/KM)}):t('All stops');
 $('zt').innerHTML=[...new Set([...rt,st.t])].map(w=>`<button id="zt-${slug(w)}" data-town="${esc(w)}">${t('{town} streets',{town:w})}</button>`).join('');
 if(!$('base')){svg.innerHTML=`<clipPath id="cp"><path d="${GEO.regions.join('')}"/></clipPath><g id="base">${GEO.regions.map(d=>`<path d="${d}" fill="var(--land)"/>`).join('')}<g clip-path="url(#cp)"><path class="r2" d="${GEO.r2}"/><path class="r1" d="${GEO.r1}"/><g id="streets"></g></g>${GEO.regions.map(d=>`<path d="${d}" fill="none" stroke="var(--road)" stroke-width="1"/>`).join('')}</g><g id="over"></g>`}
 if(mode!='fit'&&mode!='t:'+st.t&&!rt.includes(mode.slice(2)))mode='all';home();over()}
const home=()=>{V=mode=='fit'?fit(close.length?close:route()):mode=='all'?all():mode.startsWith('t:')?town(mode.slice(2)):lim(V)};
// street files load only when the map is zoomed in over a town
async function streets(w0){if(ST[w0])return;ST[w0]={wait:1};$('load').textContent=t('Loading streets');
 try{const q=await fetch(ROOT+'streets/'+slug(w0)+'.json');if(!q.ok)throw 0;const d=await q.json();ST[w0]=d;const g=document.createElementNS('http://www.w3.org/2000/svg','g'),[x,y,w,h]=d.box;
  g.dataset.s=w0;g.innerHTML=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--land)"/>`+[3,2,1].map(k=>`<path class="r${k}" d="${d.r[k-1]}"/>`).join('');$('streets').append(g);$('load').textContent='';over()}
 catch(e){$('load').textContent=t('Streets did not load. Zoom out and in to retry.');setTimeout(()=>{delete ST[w0];$('load').textContent=''},5000)}}
function over(anim){
 const b=box(),u=V.u,W=b.w*u,H=b.h*u,vx=V.x-W/2,vy=V.y-H/2,far=maxU()/u,street=u<.075;
 svg.setAttribute('viewBox',`${vx} ${vy} ${W} ${H}`);svg.classList.toggle('in',far>1.01);svg.classList.toggle('mid',far>2.2&&!street);svg.classList.toggle('st',street);
 $('zall').disabled=$('zout').disabled=far<1.01;$('zin').disabled=u<=minU()*1.001;
 const see=(x,y,m=0)=>x>vx-m&&x<vx+W+m&&y>vy-m&&y<vy+H+m;
 const R=30;for(const t in GEO.towns){const[x,y]=GEO.towns[t],on=u<.3&&see(x,y,R);if(on&&!anim)streets(t);const g=document.querySelector(`[data-s="${t}"]`);if(g)g.style.display=on?'':'none'}
 const pw=n=>Math.max(30,n.join(' ').length*9+14)*u,by=new Map();
 P0.forEach((x,i)=>{const q=pos(x),k=q[0]+','+q[1];if(!by.has(k))by.set(k,{ts:[x.town],ls:[x.p?x.p[2]:x.town],n:[],x:q[0],y:q[1],ex:!!x.p,keys:[k]});by.get(k).n.push(i+1)});
 // pins that would overlap at this scale are merged into one
 const pins=[...by.values()],uni=a=>[...new Set(a)];
 for(let i=0;i<pins.length;i++)for(let j=i+1;j<pins.length;j++){const a=pins[i],c=pins[j];if(Math.abs(a.x-c.x)<(pw(a.n)+pw(c.n))/2&&Math.abs(a.y-c.y)<30*u){pins[i]={ts:uni([...a.ts,...c.ts]),ls:uni([...a.ls,...c.ls]),n:[...a.n,...c.n].sort((p,q)=>p-q),x:(a.x+c.x)/2,y:(a.y+c.y)/2,ex:a.ex&&c.ex,keys:[...a.keys,...c.keys]};pins.splice(j,1);j=i}}
 const at=q=>{const k=q[0]+','+q[1],p=pins.find(p=>p.keys.includes(k));return p?[p.x,p.y]:q};
 const seq=P0.map(pos);if(P0[0].town!=st.t)seq.unshift(GEO.towns[st.t]);
 const L=seq.slice(1).map((q,i)=>{const a=at(seq[i]),c=at(q),k=.16;if(a[0]==c[0]&&a[1]==c[1])return'';return`<path d="M${a[0]} ${a[1]}Q${(a[0]+c[0])/2+(c[1]-a[1])*k} ${(a[1]+c[1])/2-(c[0]-a[0])*k} ${c[0]} ${c[1]}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="8 5"/>`}).join('');
 const used=pins.map(p=>[p.x-pw(p.n)/2,p.y-15*u,p.x+pw(p.n)/2,p.y+15*u]),hitB=r=>used.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);
 const label=(t,x,y,gap,fs,must,up)=>{const w=t.length*fs*.58*u,h=fs*1.25*u,g=gap*u;for(const[a,X,Y]of[['start',x+g,y],['end',x-g,y],['middle',x,y+(up+9)*u],['middle',x,y-(up+9)*u]]){const l=a=='start'?X:a=='end'?X-w:X-w/2,r=[l,Y-h/2,l+w,Y+h/2];if(r[0]<vx||r[2]>vx+W||hitB(r))continue;used.push(r);return`<text x="${X}" y="${Y+fs*.36*u}" text-anchor="${a}" font-size="${fs*u}"${must?' style="font-weight:800"':''}>${esc(t)}</text>`}return''};
 const on=new Set(pins.flatMap(p=>p.ts)),rest=Object.entries(GEO.towns).filter(([t])=>!on.has(t)&&see(...GEO.towns[t])).sort((a,c)=>(c[0]==st.t)-(a[0]==st.t));
 let marks='',dots='',txt='',hits='';used.push([vx+W-58*u,vy,vx+W,vy+104*u],[vx,vy+H-30*u,vx+W*.32,vy+H]);
 for(const[,[x,y]]of rest)used.push([x-5*u,y-5*u,x+5*u,y+5*u]);
 if(street&&!anim)for(const t in ST)for(const[x,y]of ST[t].poi||[])if(see(x,y)&&!used.some(q=>q[4]==x&&q[5]==y))used.push([x-5*u,y-5*u,x+5*u,y+5*u,x,y]);
 for(const p of pins.sort((a,b)=>b.ex-a.ex)){if(!see(p.x,p.y,40*u))continue;const s=p.n.join(' '),w=pw(p.n),m=p.keys.length>1,hol=far>2.2&&!p.ex;
  const q=[p.x,p.y,w/u/2+(m?8:5),15,1,21];txt+=label(names(street?p.ls.map(l=>GEO.towns[l]?t('{town} (town only)',{town:l}):l):p.ts),...q)||(m?label(t('Tap to separate'),...q):street&&!p.ex?label(t('Town only'),...q):'');
  dots+=`${m?`<rect x="${p.x-w/2-4*u}" y="${p.y-19*u}" width="${w+8*u}" height="${38*u}" rx="${19*u}" fill="none" stroke="var(--red)" stroke-width="${2*u}"/>`:''}<rect x="${p.x-w/2}" y="${p.y-15*u}" width="${w}" height="${30*u}" rx="${15*u}" fill="var(--${hol?'land':'red'})" stroke="var(--red)" stroke-width="${hol?3*u:0}"/><text class="n" x="${p.x}" y="${p.y+5.5*u}" font-size="${15*u}" text-anchor="middle"${hol?' style="fill:var(--red)"':''}>${s}</text>`;
  hits+=m?`<rect class="t" data-z="${p.keys.join('|')}" x="${p.x-w/2-6*u}" y="${p.y-22*u}" width="${w+12*u}" height="${44*u}" fill="transparent"/>`:street?'':`<circle class="t" data-t="${esc(p.ts[0])}" cx="${p.x}" cy="${p.y}" r="${20*u}" fill="transparent"/>`}
 for(const[t,[x,y]]of rest){const me=t==st.t;if(!street)dots+=`<circle cx="${x}" cy="${y}" r="${(me?7:4)*u}" fill="var(--${me?'red':'ink'})"/>`;txt+=label(t,x,y,me?11:8,me?15:12.5,me,me?8:6);if(!street)hits=`<circle class="t" data-t="${esc(t)}" cx="${x}" cy="${y}" r="${20*u}" fill="transparent"/>`+hits}
 if(far>2.2)for(const[t,[x,y]]of Object.entries(GEO.more)){if(!see(x,y))continue;const l=label(t,x,y,7,12,0,5);if(l){dots+=`<circle cx="${x}" cy="${y}" r="${2.5*u}" fill="var(--mute)"/>`;txt+=l}}
 if(u<.2&&!anim){const done=new Set(),pd=new Set();
  if(street)for(const t in ST)for(const[x,y,n]of ST[t].poi||[]){if(!see(x,y)||pd.has(x+n))continue;pd.add(x+n);const l=label(n,x,y,9,13,0,6);if(l){marks+=`<rect x="${x-5*u}" y="${y-5*u}" width="${10*u}" height="${10*u}" fill="var(--link)" stroke="var(--land)" stroke-width="${1.5*u}"/>`;txt+=l}}
  for(const t in ST)for(const[x,y,a,n,k]of[...(ST[t].names||[])].sort((p,q)=>p[4]-q[4])){if((k>2&&u>.035)||done.has(n)||!see(x,y))continue;const w=n.length*6.4*u,c=Math.abs(Math.cos(a*Math.PI/180)),s=Math.abs(Math.sin(a*Math.PI/180)),rw=(w*c+13*u*s)/2,rh=(w*s+13*u*c)/2,r=[x-rw,y-rh,x+rw,y+rh];if(r[0]<vx||r[2]>vx+W||hitB(r))continue;used.push(r);done.add(n);txt+=`<text x="${x}" y="${y+4*u}" font-size="${12*u}" text-anchor="middle" transform="rotate(${a} ${x} ${y})" style="fill:var(--mute)">${n.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`}}
 const km=[50,20,10,5,2,1,.5,.2,.1].find(k=>k*KM/u<b.w*.3)||.1,sx=vx+6*u,sy=vy+H-8*u;
 const bar=`<path d="M${sx} ${sy-5*u}V${sy}H${sx+km*KM}V${sy-5*u}" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="${sx}" y="${sy-9*u}" font-size="${12*u}">${km<1?km*1000+' m':km+' km'}</text>`;
 $('over').innerHTML=`${L}<g stroke-width="${4*u}">${txt}${bar}</g>${marks}${dots}${hits}`;
}
// Visitor counter (GoatCounter): counts each service page once per visit to it. No cookies, nothing personal.
let seen=location.pathname;const gc=CONFIG.goatcounter&&own&&!/^(localhost|127\.)/.test(location.hostname);
if(gc){const g=document.createElement('script');g.async=1;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter='https://'+CONFIG.goatcounter+'.goatcounter.com/count';document.head.append(g)}
const count2=()=>{if(gc&&location.pathname!=seen){seen=location.pathname;try{window.goatcounter.count({path:seen})}catch(e){}}};
const nav=how=>{try{history[how||'replaceState'](null,'',own?here().replace('#',(ask?location.search:'')+'#'):'#'+st.s+'-'+slug(st.t))}catch(e){}count2()};
document.addEventListener('change',e=>{const i=e.target.id;
 if(i=='svc'){st.s=e.target.value;nav();draw()}else if(i=='town'){st.t=e.target.value;nav();draw()}
 else if(/^o\d$/.test(i)){const o=opts();o[+i[1]]=+e.target.value;st.o[st.s]=o;nav();draw()}
 else if(e.target.dataset.k){const k=decodeURIComponent(e.target.dataset.k);if(e.target.checked)st.c[k]=1;else delete st.c[k];count();save()}});
svg.addEventListener('click',e=>{if(moved){moved=0;return}const d=e.target.dataset||{};if(d.z)go(fitP(d.z.split('|').map(k=>k.split(',').map(Number)),3.2),'free');else if(d.t&&d.t!=st.t){st.t=d.t;nav();draw()}});
$('zt').onclick=e=>{const t=e.target.dataset.town;if(t)go(town(t),'t:'+t)};$('zfit').onclick=()=>go(fit(close.length?close:route()),'fit');$('zall').onclick=()=>go(all(),'all');
$('zin').onclick=()=>go(zoom(2),'free');$('zout').onclick=()=>go(zoom(1/2),'free');
svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();cancelAnimationFrame(raf);mode='free';V=lim(zoom(Math.exp(-e.deltaY*.01),e.clientX,e.clientY));over()},{passive:false});
const pt=new Map();
svg.addEventListener('pointerdown',e=>{if(!pt.size)moved=0;pt.set(e.pointerId,[e.clientX,e.clientY])});
addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];
 if(pt.size==1){if(!svg.classList.contains('in')||(!moved&&Math.hypot(n[0]-o[0],n[1]-o[1])<6))return;V=lim({x:V.x-(n[0]-o[0])*V.u,y:V.y-(n[1]-o[1])*V.u,u:V.u})}
 else{const q=[...pt].find(([i])=>i!=e.pointerId)[1],d=p=>Math.hypot(p[0]-q[0],p[1]-q[1]);V=lim(zoom(d(n)/Math.max(1,d(o)),(n[0]+q[0])/2,(n[1]+q[1])/2))}
 cancelAnimationFrame(raf);moved=1;mode='free';pt.set(e.pointerId,n);over()});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>pt.delete(e.pointerId));
svg.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
$('reset').onclick=()=>{for(const k in st.c)if(k.startsWith(st.s+'|'))delete st.c[k];draw()};
$('copy').onclick=async e=>{const b=e.currentTarget,x=tr(SV[st.s].n)+'\n'+t('This is not a government website.')+'\n'+t('Bring originals and certified copies')+'\n'+stops().map((p,i)=>`\n${i+1}. ${tr(p.k)}, ${p.town}\n${p.items.map(m=>`[${st.c[key(p,i,m)]?'x':' '}] ${tr(m[0])}${m[1]?': '+E(m[1]):m[1]===null?': '+t('ask for amount'):m[1]===0?': '+t('Free'):''}`).join('\n')}`).join('\n')+'\n\n'+t('Confirm fees and offices before you travel.');say(b,'Copy checklist','Copied',x)};
const say=async(b,was,done,x)=>{try{await navigator.clipboard.writeText(x);b.textContent=t(done)}catch(_){b.textContent=t('Copy is blocked here')}setTimeout(()=>b.textContent=t(was),1800)};
addEventListener('popstate',()=>{readUrl();draw()});
// Service links switch in place, without loading a new page.
$('all').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();visit(PAGES.find(p=>p.u==a.dataset.u));nav('pushState');draw();$('pt').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})};
$('nm').onclick=e=>{if(!own)e.preventDefault()};
$('print').onclick=()=>print();$('print').hidden=!own;
if(own){$('wa').hidden=$('link').hidden=false;$('link').onclick=e=>say(e.currentTarget,'Copy link','Link copied',e.currentTarget.dataset.u);
 if(navigator.geolocation){$('loc').hidden=false;$('loc').onclick=()=>{const m=(s,v)=>$('locm').textContent=t(s,v);m('Finding your nearest town');navigator.geolocation.getCurrentPosition(p=>{const[x0,y1,K,C]=GEO.p,x=(p.coords.longitude-x0)*C*K+12,y=(y1-p.coords.latitude)*K+12;
   const[w,d]=Object.entries(GEO.towns).map(([w,q])=>[w,Math.hypot(q[0]-x,q[1]-y)/KM]).sort((a,b)=>a[1]-b[1])[0];if(d>80)return m('You seem to be outside Eswatini. Choose a town instead.');
   st.t=w;nav();draw();m('Nearest town on this map: {town}. Your location is not saved or sent.',{town:w})},()=>m('Location is not available. Choose a town instead.'),{timeout:10000,maximumAge:60000})}}
 if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register(ROOT+'sw.js').catch(()=>{})}
const ask=new URLSearchParams(location.search).get('lang'),canSs=CONFIG.siswati||!own||ask=='ss';
const speak=l=>{L2=canSs&&l=='ss'?'ss':'en';if(canSs)st.l=L2;document.documentElement.lang=L2;STAT.forEach(([e,s])=>e.textContent=t(s));
 $('zin').ariaLabel=t('Zoom in');$('zout').ariaLabel=t('Zoom out');$('locm').textContent='';
 $('l-en').ariaPressed=L2=='en';$('l-ss').ariaPressed=L2=='ss';$('tg').textContent=t(CONFIG.tagline);
 $('draft').hidden=L2!='ss'||!CONFIG.siswatiDraft;$('draft').textContent=t('Draft translation. If something is unclear, check the English.')};
$('lang').hidden=!canSs;$('l-en').onclick=()=>{speak('en');draw()};$('l-ss').onclick=()=>{speak('ss');draw()};speak(ask||st.l);

draw();const sized=new ResizeObserver(()=>{cancelAnimationFrame(raf);home();over()});sized.observe(svg);
}
