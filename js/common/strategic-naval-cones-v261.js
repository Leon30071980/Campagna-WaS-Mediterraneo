// v2.61 — individual naval reach; display only, never changes mission validation.
export function navalConeGroups(groups,zones,arrival,distance,budget){
 const total=groups.reduce((n,g)=>n+g.units.length,0),out=[];
 for(const z of zones){
  const perPort=groups.map(g=>{
   const outbound=distance(g.portId,z),inbound=distance(arrival||g.portId,z);
   const required=[outbound,inbound].every(n=>Number.isFinite(n)&&n>=0)?outbound+inbound:null;
   const units=g.units.filter(u=>{const b=budget(u);return required!==null&&Number.isFinite(b)&&b>=required});
   return {portId:g.portId,zoneId:z,required,units};
  });
  const count=perPort.reduce((n,g)=>n+g.units.length,0),complete=total>0&&count===total;
  for(const g of perPort)if(g.units.length)out.push({...g,complete,count,total});
 }
 return out;
}
export function navalConeName(units){
 const names=units.map(u=>String(u.nome));
 return names.length>3?names.slice(0,2).join(' · ')+' +'+(names.length-2):names.join(' · ');
}
