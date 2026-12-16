import osmium,json,sys
from collections import Counter
F=sys.argv[1]
R={'motorway':1,'trunk':1,'primary':1,'motorway_link':1,'trunk_link':1,'primary_link':1,'secondary':2,'tertiary':2,'secondary_link':2,'tertiary_link':2,'residential':3,'unclassified':3,'living_street':3,'pedestrian':3}
roads=[];poi=[];places=[]
AM={'police','post_office','townhall','courthouse','hospital','public_building'}
def want(t):
    return t.get('amenity') in AM or 'government' in t or t.get('office') in('government','tax','administrative','lawyer') or t.get('building') in('government','public') or any(k in (t.get('name','')).lower() for k in('home affairs','revenue','ministry','registrar','post office','police','licens','civil centre','government','maternity','inkhundla','justice'))
fp=osmium.FileProcessor(F).with_locations().with_areas()
for o in fp:
    t={k.k:k.v for k in o.tags} if len(o.tags) else {}
    if not t: continue
    if o.is_way() and t.get('highway') in R:
        try: roads.append([R[t['highway']],t.get('name') or '',t.get('ref') or '',[[round(n.lon,5),round(n.lat,5)] for n in o.nodes]])
        except Exception: pass
    if o.is_node():
        if 'place' in t and 'name' in t: places.append([t['place'],t['name'],o.lon,o.lat])
        if want(t): poi.append(['n',o.id,round(o.lon,6),round(o.lat,6),t])
    elif o.is_area() and want(t):
        p=[(n.lon,n.lat) for r in o.outer_rings() for n in r]
        poi.append(['w' if o.from_way() else 'r',o.orig_id(),round((min(x for x,_ in p)+max(x for x,_ in p))/2,6),round((min(y for _,y in p)+max(y for _,y in p))/2,6),t])
json.dump(dict(roads=roads,poi=poi,places=places),open(__file__.replace('1_extract.py','osm.json'),'w'))
print(len(roads),Counter(r[0] for r in roads),len(poi),len(places),sum(1 for r in roads if r[1]))
