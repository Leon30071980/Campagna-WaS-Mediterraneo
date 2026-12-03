// v2.79 — occupied friendly bases show labels; all-base toggles explicitly override.
export function showBaseLabel(base,side,allPorts=false,allAirports=false){
 const all=base.kind==='port'?allPorts:base.kind==='airport'?allAirports:false;
 if(base.kind!=='port'&&base.kind!=='airport')return false;
 return all===true||(base.owner===side&&Number.isFinite(base.count)&&base.count>0);
}
export function baseHoverText(base,side){
 return base.owner!==side||base.count===0?base.name:base.description;
}
