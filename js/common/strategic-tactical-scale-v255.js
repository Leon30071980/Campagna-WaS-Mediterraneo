// v2.55: fixed screen-size tactical symbology, anchored to existing map positions.
// Preserve the overview size on smaller screens; cap the nominal scale at one CSS pixel per map unit.
export function tacticalScale(viewport,screenScale,mapWidth=1305){
 if(!(screenScale>0)||!(viewport?.[2]>0)||!(mapWidth>0))return 1;
 return Math.min(1,viewport[2]*screenScale/mapWidth)/screenScale;
}
export function scaledTacticalBox(b,k){
 return {x:b.x+b.w*(1-k)/2,y:b.y+b.h*(1-k)/2,w:b.w*k,h:b.h*k};
}
export function tacticalTransform(b,k){
 const x=b.x+b.w/2,y=b.y+b.h/2;
 return 'translate('+x+' '+y+') scale('+k+') translate('+(-x)+' '+(-y)+')';
}
export function scaledDash(dash,k){
 if(!dash||dash==='none')return 'none';
 return String(dash).trim().split(/[ ,]+/).map(x=>Number(x)*k).join(' ');
}
