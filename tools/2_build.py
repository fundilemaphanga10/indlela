import json,math,glob,os,re
from shapely.geometry import LineString,box
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.dirname(HERE));K=540;C=math.cos(math.radians(26.5))
g=json.load(open(HERE+'/boundaries.geojson'));d=json.load(open(HERE+'/osm.json'))
pts=[p for f in g['features'] for p in f['geometry']['coordinates'][0]]
x0=min(p[0] for p in pts);x1=max(p[0] for p in pts);y0=min(p[1] for p in pts);y1=max(p[1] for p in pts)
pr=lambda p,n=2:(round((p[0]-x0)*C*K+12,n),round((y1-p[1])*K+12,n))
M=K/111200 # units per metre
T={'Mbabane':(31.1447,-26.3257),"Pigg's Peak":(31.2476,-25.9617),'Matsapha':(31.3084,-26.4945),'Manzini':(31.3751,-26.4976),'Mankayane':(31.0576,-26.6804),'Tshaneni':(31.7543,-25.9995),'Simunye':(31.9195,-26.2084),'Siteki':(31.9463,-26.4536),'Siphofaneni':(31.683,-26.6813),'Matata':(31.9235,-26.8708),'Hluti':(31.5576,-27.2044),'Nhlangano':(31.2007,-27.1127),'Hlatikhulu':(31.3255,-26.9739)}
MORE={'Kwaluseni':(31.3333,-26.4833)}
for p in d['places']:
    if p[1] in('Ezulwini','Lobamba','Malkerns','Big Bend','Mpaka','Luve','Lomahasha','Buhleni','Gege','Bhunya','Bulembu','Sidvokodvo','Mhlume','Vuvulane','Lavumisa','Nsoko') and p[0] in('town','village'): MORE.setdefault(p[1],(p[2],p[3]))
def path(c,n):
    q=[pr(p,n) for p in c];s=f'M{q[0][0]:g} {q[0][1]:g}'
    return s+''.join(f'L{a:g} {b:g}' for a,b in q[1:])
def simp(c,m): return list(LineString(c).simplify(m/111200).coords)
roads=[r for r in d['roads'] if len(r[3])>1]
def merge(cls,m):
    from shapely.ops import linemerge
    g=linemerge([LineString(r[3]) for r in roads if r[0]==cls]);L=list(g.geoms) if hasattr(g,'geoms') else [g]
    return ''.join(path(l.simplify(m/111200).coords,1) for l in L if l.length*111200>m*2)
inb=lambda r:True
geo=dict(p=[x0,y1,K,C],w=round((x1-x0)*C*K+24),h=round((y1-y0)*K+24),regions=[path(f['geometry']['coordinates'][0],1)+'Z' for f in g['features']],r1=merge(1,60),r2=merge(2,120),towns={k:pr(v) for k,v in T.items()},more={k:pr(v) for k,v in MORE.items()})
# numbered pins: only where the map names one clear match in that town
P={(k+str(i)):(x,y) for k,i,x,y,t in d['poi']}
B={'Mbabane':{'police':('w224389002','Mbabane Police Station'),'post':('w162142435','Post office'),'hq':('w393275854','Home Affairs building'),'hosp':('w393402376','Mbabane Government Hospital')},
'Manzini':{'police':('n2640804079','Manzini Police Station'),'hosp':('w258822222','RFM Hospital')},
'Matsapha':{'police':('n1405223022','Matsapha Police Station')},
"Pigg's Peak":{'police':('n5232606023',"Pigg's Peak Police Station"),'hosp':('w784172517',"Pigg's Peak Hospital")},
'Mankayane':{'police':('w1126279848','Mankayane Police Station'),'hosp':('w1126297468','Mankayane Government Hospital')},
'Siteki':{'police':('n2330307289','Siteki police station'),'hosp':('w429714741','Good Shepherd Hospital')},
'Nhlangano':{'police':('n2276767742','Nhlangano Police Station'),'hosp':('w784171533','Nhlangano Health Centre')},
'Hlatikhulu':{'hosp':('w784172762','Hlatikhulu General Hospital')},
'Hluti':{'police':('w1182661407','Hluti Police Station'),'post':('w394935381','Post office')}}
geo['b']={t:{k:[*pr(P[i],3),n,round(P[i][1],6),round(P[i][0],6)] for k,(i,n) in v.items()} for t,v in B.items()}
used={i for v in B.values() for i,_ in v.values()}|{'w415676264'};os.makedirs('streets',exist_ok=True);tot=0
for t,c in T.items():
    R={'Mbabane':6000,'Manzini':6500,'Matsapha':6500}.get(t,3500);dx=R/111200/C;dy=R/111200;bb=box(c[0]-dx,c[1]-dy,c[0]+dx,c[1]+dy)
    out={1:'',2:'',3:''};lab={}
    for k,n,ref,co in roads:
        l=LineString(co)
        if not l.intersects(bb): continue
        q=l.intersection(bb)
        for s in (q.geoms if hasattr(q,'geoms') else [q]):
            if s.geom_type!='LineString': continue
            s=s.simplify(3/111200);out[k]+=path(s.coords,2)
            nm=n or (ref if k<3 else '')
            if nm and s.length>0:
                m=s.interpolate(.5,normalized=True);a=s.interpolate(.4,normalized=True);b=s.interpolate(.6,normalized=True);A=pr(a.coords[0],4);Z=pr(b.coords[0],4)
                an=math.degrees(math.atan2(Z[1]-A[1],Z[0]-A[0]));an=an-180 if an>90 else an+180 if an<-90 else an
                lab.setdefault(nm,[]).append((s.length,[*pr(m.coords[0]),round(an),nm,k]))
    poi=[];seen=[]
    for k,i,x,y,g2 in sorted(d['poi'],key=lambda p:p[0]=='r'):
        if abs(x-c[0])>dx or abs(y-c[1])>dy or k+str(i) in used: continue
        a=g2.get('amenity');n=g2.get('name','')
        if a=='post_office':n='Post office'
        if not n or 'Inkhundla' in n or 'club' in n or not(a in('police','post_office','townhall','courthouse','hospital') or g2.get('office')=='government' or g2.get('building')=='public'): continue
        n=n.replace('Manaini','Manzini').replace('Piggs','Pigg\'s')
        if any(n==m and math.hypot(x-p,y-q)<.002 for m,p,q in seen) or re.search('Raleigh|Hlatikhulu General|Good Shepherd|Nurses|Kalamvelase|NERCHA|Bilharzia|^Agriculture|Baylor|Broadcasting|Curriculum|High Commission|REO Offices',n): continue
        seen.append((n,x,y));poi.append([*pr((x,y),3),n,1 if a=='post_office' or a=='police' or 'overnment' in n else 0])
    lb=[q[1] for v in lab.values() for q in sorted(v,key=lambda z:-z[0])[:3]]
    q=pr((c[0]-dx,c[1]+dy));z=pr((c[0]+dx,c[1]-dy))
    s=re.sub('[^a-z]','',t.lower());json.dump(dict(box=[*q,round(z[0]-q[0],2),round(z[1]-q[1],2)],r=[out[1],out[2],out[3]],names=lb,poi=sorted(poi,key=lambda p:-p[3])),open(f'streets/{s}.json','w'),separators=(',',':'))
    sz=os.path.getsize(f'streets/{s}.json');tot+=sz;print(t,sz//1024,'KB',len(lb),'labels',len(poi),'pois',out[3].count('M'),'streets')
open('geo.js','w').write('// Generated by build.py from OpenStreetMap data. Do not edit by hand.\nconst GEO='+json.dumps(geo,separators=(',',':'))+';\n')
print(tot//1024,'KB streets; index',os.path.getsize('index.html')//1024,'KB; geo',os.path.getsize('geo.js')//1024,'KB')
