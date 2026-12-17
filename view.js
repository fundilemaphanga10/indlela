// Turns the facts in services.js into the text on the page.
// Used by the live page (app.js) and by tools/3_pages.mjs, which writes the same text into each page for search engines and slow phones.
let st={s:'id',o:{},t:'Mbabane',c:{}};
// t() looks up one phrase. tr() does the same sentence by sentence for longer text.
let L2='en';const t=(s,v)=>{let o=L2=='ss'&&SS[s]||s;if(v)for(const k in v)o=o.replace('{'+k+'}',()=>v[k]);return o};
const tr=s=>L2=='ss'?SS[s]||s.split(/(?<=[.?!]) /).map(x=>t(x)).join(' '):s;
const day=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const slug=t=>t.toLowerCase().replace(/[^a-z]/g,'');
const dist=(a,b)=>Math.hypot(GEO.towns[a][0]-GEO.towns[b][0],GEO.towns[a][1]-GEO.towns[b][1]);
const near=l=>l=='near'?st.t:[...l].sort((a,b)=>dist(st.t,a)-dist(st.t,b))[0];
const opts=()=>SV[st.s].o.map(([,c],i)=>{const n=(st.o[st.s]||[])[i];return c[n]?n:0});
const stops=()=>SV[st.s].f(opts()).map(x=>{const town=near(x.at),p=x.b&&(!x.bt||x.bt.includes(town))&&GEO.b[town]?.[x.b];return{...x,town,p}});
const E=n=>'E'+n.toLocaleString('en-GB');
const key=(x,i,m)=>[st.s,x.k,i,m[0]].join('|');
const sel=(id,l,a,v)=>`<label class="f" for="${id}">${l}<select id="${id}">${a.map(([k,t])=>`<option value="${k}"${k==v?' selected':''}>${t}</option>`).join('')}</select></label>`;
// The page that matches the service and options now chosen.
const pageOf=()=>PAGES.find(p=>p.s==st.s&&p.o&&Object.entries(p.o).every(([i,c])=>opts()[i]==c))||PAGES.find(p=>p.s==st.s&&!p.o);
const svName=()=>pageOf().n||SV[st.s].n;
const due=()=>{const d=new Date(SV[st.s].on+'T12:00');d.setDate(d.getDate()+CONFIG.reviewDays);return d};
// root is the path back to the home page, now is the date to judge an overdue check by.
function view(root,now=new Date){
 const P=stops(),sv=SV[st.s],all=P.flatMap(x=>x.items),fee=all.reduce((a,m)=>a+(m[1]||0),0),unk=all.some(m=>m[1]===null),tn=new Set(P.map(x=>x.town)).size,late=now>due(),W=CONFIG.whatsapp,M=CONFIG.email,R=CONFIG.repo,rt='Change to report for '+sv.n+' ('+st.t+'): ';
 return{P,late,
 pick:`<label class="f" for="svc">${t('What do you need to do?')}<select id="svc">${CATS.map((c,i)=>`<optgroup label="${t(c)}">${Object.entries(SV).filter(([,v])=>v.cat==i).map(([k,v])=>`<option value="${k}"${k==st.s?' selected':''}>${tr(v.n)}</option>`).join('')}</optgroup>`).join('')}</select></label>`+sel('town',t('Nearest town'),Object.keys(GEO.towns).sort().map(t=>[t,t]),st.t)+sv.o.map((o,i)=>sel('o'+i,tr(o[0]),o[1].map((x,j)=>[j,tr(x)]),opts()[i])).join(''),
 sum:`<div><b>${P.length}</b><span>${L2=='ss'?t(P.length>1?'stops in {n} towns':'stop in {n} town',{n:tn}):`stop${P.length>1?'s':''} in ${tn} town${tn>1?'s':''}`}</span></div><div><b>${fee?E(fee):t(unk?'Ask':'Free')}</b><span>${t(fee?(unk?'plus fees not confirmed':'published fees'):unk?'fee not confirmed':'no published fee to pay')}</span></div><div><b id="done">0/${all.length}</b><span>${t('items ticked')}</span></div>`,
 stops:P.map((x,i)=>`<article class="stop"><i>${i+1}</i><div><h3>${tr(x.k)}</h3><p class="w">${t(x.at=='near'?'In or near {town}':'{town}',{town:x.town})}${x.place?'. '+tr(x.place):''}. <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.p?x.p[3]+','+x.p[4]:x.q+' '+x.town+' Eswatini')}">${t('Open in Google Maps')}</a><br>${x.p?t('Pinned on the map: {place}.',{place:x.p[2]}):t('Exact building not mapped yet.')}</p><p class="d">${tr(x.d)}</p>${x.items.map((m,j)=>`<label class="c"><input type="checkbox" id="c${i}-${j}" data-k="${encodeURIComponent(key(x,i,m))}"${st.c[key(x,i,m)]?' checked':''}><span>${tr(m[0])}</span><b>${m.length>1?(m[1]===null?t('Ask'):m[1]?E(m[1]):t('Free')):''}</b></label>`).join('')}${x.warn?`<p class="warn">${tr(x.warn)}</p>`:''}</div></article>`).join(''),
 src:`<h2>${t('Where this comes from')}</h2><ul>${sv.s.map(k=>`<li><a target="_blank" rel="noopener" href="${S[k][1]}">${S[k][0]}</a></li>`).join('')}</ul><p>${t('Building pins come from OpenStreetMap, data of 15 December 2026. Where the source does not set out the order of visits, it has been worked out from what each office asks for.')}</p>`,
 ok:(sv.ok?t('Confirmed by {who}.',{who:sv.ok}):t('Checked online only. No office has confirmed these details yet.'))+' '+t('Last checked: {date}.',{date:day(new Date(sv.on+'T12:00'))})+' '+(late?t('This check is overdue, so the details may have changed.'):t('Next check due: {date}.',{date:day(due())})),
 online:`<div class="on"><h2>${t('Can I do this online?')}</h2><p>${sv.online?`${t('Partly. The government\u2019s GIYH platform lists:')} ${tr(sv.online)} ${t('It needs a login, and this guide has not tested it.')} <a href="${GIYH}" target="_blank" rel="noopener">${t('Open GIYH')}</a>`:t('No online option was found for this service.')}</p></div>`,
 docs:`<div class="on"><h2>${t('Bring originals and certified copies')}</h2><p>${t('Bring the original and a certified copy of every ID and certificate, even if a government page asks for only one. Going without can mean a second trip.')}</p><p>${t('To certify a copy, take it with the original to a police station. An officer checks, signs and stamps it.')} ${t('By law, police sergeants and higher ranks, postmasters, attorneys and magistrates are commissioners of oaths.')} <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('police station '+st.t+' Eswatini')}">${t('Find a police station')}</a></p></div>`,
 rep:W||M||R?`<p>${t('Is a fee, document or office wrong?')}</p><div class="act" style="margin-top:0">${W?`<a target="_blank" rel="noopener" href="https://wa.me/${W}?text=${encodeURIComponent(rt)}">${t('Report it on WhatsApp')}</a>`:''}${M?`<a href="mailto:${M}?subject=${encodeURIComponent(rt)}">${t('Report it by email')}</a>`:''}${R?`<a target="_blank" rel="noopener" href="${R}/issues/new?template=report-a-change.md&title=${encodeURIComponent('Change: '+sv.n+' ('+st.t+')')}">${t('Report it on GitHub')}</a><a target="_blank" rel="noopener" href="${R}/blob/main/CHANGES.md">${t('See what has changed')}</a>`:''}</div>${R&&!W&&!M?`<p>${t('You need a free GitHub account to report. Reports are public, so leave out ID numbers and personal details.')}</p>`:''}`:'',
 pt:t('{service}, from {town}',{service:tr(svName()),town:st.t}),
 po:sv.o.map((o,i)=>tr(o[0])+': '+tr(o[1][opts()[i]])).join('. '),
 all:`<h2>${t('All services')}</h2><div>${CATS.map((c,i)=>`<section><h3>${t(c)}</h3><ul>${PAGES.filter(p=>SV[p.s].cat==i).map(p=>`<li><a href="${root}${p.u}/" data-u="${p.u}"${p==pageOf()?' aria-current="page"':''}>${tr(p.n||SV[p.s].n)}</a></li>`).join('')}</ul></section>`).join('')}</div>`}}
