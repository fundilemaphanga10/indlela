// Writes index.html, one folder per service in pages.js, sitemap.xml and robots.txt.
// GitHub runs this after every change (.github/workflows/pages.yml). To run it yourself: node tools/3_pages.mjs
import fs from 'node:fs';
const at=f=>new URL('../'+f,import.meta.url),read=f=>fs.readFileSync(at(f),'utf8');
const A=new Function(['config.js','geo.js','services.js','pages.js','view.js'].map(read).join('\n')+';return{SV,PAGES,HOME,CONFIG,view,set:x=>st=x}')();
const T=read('tools/template.html'),{CONFIG:C,PAGES,HOME,SV}=A,esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const put=(f,x)=>{if(!fs.existsSync(at(f))||read(f)!==x)fs.writeFileSync(at(f),x)};
function page(p){const root=p.u?'../':'./',o=[];for(const i in p.o||{})o[i]=p.o[i];
 A.set({s:p.s,o:{[p.s]:o},t:'Mbabane',c:{}});const v=A.view(root,new Date(SV[p.s].on)),url=C.site+(p.u?p.u+'/':'');
 const D={...v,root,url,site:C.site,name:esc(C.name),tagline:esc(C.tagline),title:esc(p.t),desc:esc(p.d),pt:esc(v.pt),po:esc(v.po),ok:esc(v.ok),lang:C.siswati?'':' hidden',h:p.u?'p':'h1',h2:p.u?'h1':'h2',robots:C.searchable?'':'<meta name="robots" content="noindex">\n'};
 return T.replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in D))throw Error('Unknown placeholder '+k);return D[k]})}
put('index.html',page({...HOME,s:'id'}));
for(const p of PAGES){fs.mkdirSync(at(p.u),{recursive:true});put(p.u+'/index.html',page(p))}
const newest=PAGES.map(p=>SV[p.s].on).sort().at(-1);
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[['',newest],...PAGES.map(p=>[p.u+'/',SV[p.s].on])].map(([u,d])=>`<url><loc>${C.site}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${C.site}sitemap.xml\n`);
console.log(`Wrote the home page and ${PAGES.length} service pages. Search engines: ${C.searchable?'allowed':'asked not to list the site yet'}.`);
