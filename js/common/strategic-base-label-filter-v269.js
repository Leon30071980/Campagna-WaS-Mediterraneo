// v2.69 — independent opt-in labels; public base markers remain visible.
export function showBaseLabel(base,side,allPorts=false,allAirports=false){
 if(base.kind==='port')return base.owner===side||allPorts===true;
 if(base.kind==='airport')return base.owner===side||allAirports===true;
 return false;
}
