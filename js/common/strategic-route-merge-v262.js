// v2.62 — maritime route display only; no changes to mission distance or planning.
// Merge only at a shared sea waypoint, with the same remaining sector sequence.
const key=p=>p.join(',');
const uniqueAdjacent=pts=>pts.filter((p,i)=>!i||key(p)!==key(pts[i-1]));
const length=pts=>pts.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0);
export function mergeAssemblyRoutes(origins,trace){
 const routes=origins.filter(o=>o.raw?.length&&o.count>0).map(o=>({...o,raw:uniqueAdjacent(o.raw)})).sort((a,b)=>length(a.raw)-length(b.raw)||String(a.portId).localeCompare(String(b.portId)));
 if(!routes.length)return [];
 const accepted=[],at=new Map();
 for(const o of routes){
  let raw=o.raw;
  outer:for(let i=0;i<raw.length;i++){
   const candidates=at.get(key(raw[i]))||[],prefix=new Set(raw.slice(0,i).map(key)),remaining=JSON.stringify(trace(raw.slice(i)));
   for(const suffix of candidates){
    if(JSON.stringify(trace(suffix))!==remaining||suffix.slice(1).some(p=>prefix.has(key(p))))continue;
    raw=[...raw.slice(0,i),...suffix];break outer;
   }
  }
  accepted.push({...o,raw});
  for(let i=0;i<raw.length;i++){const k=key(raw[i]);if(!at.has(k))at.set(k,[]);at.get(k).push(raw.slice(i));}
 }
 // Reverse trie: identical remaining geometry is a single trunk. Branch totals
 // accumulate from the contributing ports, never from a different TF.
 const root={point:accepted[0].end,count:0,own:0,ports:new Set(),children:new Map()};
 for(const o of accepted){
  const pts=uniqueAdjacent([o.start,...o.raw,o.end]);if(pts.length<2||key(pts.at(-1))!==key(root.point))throw Error('Destinazione comune non valida');
  let n=root;n.count+=o.count;n.ports.add(o.portId);
  for(let i=pts.length-2;i>=0;i--){const p=pts[i],k=key(p);if(!n.children.has(k))n.children.set(k,{point:p,count:0,own:0,ports:new Set(),children:new Map()});n=n.children.get(k);n.count+=o.count;n.ports.add(o.portId)}
  n.own+=o.count;
 }
 const segments=[];
 function walk(parent,terminal){
  for(const first of parent.children.values()){
   const rev=[parent.point,first.point];let n=first;
   while(!n.own&&n.children.size===1){const next=n.children.values().next().value;if(next.count!==first.count)break;rev.push(next.point);n=next}
   segments.push({points:rev.reverse(),count:first.count,terminal,portIds:[...first.ports].sort()});
   walk(n,false);
  }
 }
 walk(root,true);
 return segments;
}
