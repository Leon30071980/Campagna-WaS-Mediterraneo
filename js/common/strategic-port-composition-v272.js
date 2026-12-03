// v2.72 — port labels use the same assigned, surviving ships as the former total.
const ORDER=['BB','BB2','BC','CV','CVL','CA','CL','DD','DE','TB','SUB','SS','PT','AUX','TR'];
export function portShipSummary(port,side,stations,lost,hull,lookup){
 if(!port||port.owner!==side)return null;
 const counts=new Map();
 for(const st of stations){if(st.portId!==port.id||lost.has(hull(st.ship)))continue;
 const t=String(lookup(st.ship)?.tipo||'').trim().toUpperCase()||'?';
 counts.set(t,(counts.get(t)||0)+1)}
 const rank=t=>ORDER.includes(t)?ORDER.indexOf(t):99;
 const parts=[...counts].sort((a,b)=>rank(a[0])-rank(b[0])||a[0].localeCompare(b[0])).map(([t,n])=>n+' '+t);
 return {count:[...counts.values()].reduce((a,b)=>a+b,0),parts};
}
export function compactPortLines(parts,max=24){
 if(!parts.length)return ['0 navi'];
 const lines=[];let line='';
 for(const part of parts){const next=line?line+' - '+part:part;if(line&&next.length>max){lines.push(line);line=part}else line=next}
 if(line)lines.push(line);return lines;
}
