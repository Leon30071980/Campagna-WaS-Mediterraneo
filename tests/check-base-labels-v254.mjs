import * as L from '../js/common/strategic-base-labels-v254.js';
function checkBaseLayout(L){
 let checks=0;const assert=(ok,msg)=>{if(!ok)throw Error(msg);checks++};
 const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
 const items=Array.from({length:12},(_,i)=>({id:'b'+i,x:140+(i%4)*4,y:120+Math.floor(i/4)*4,priority:i,labelWidth:80,subtitle:'4 slot',showLabel:true}));
 for(const zoom of [1,1.5,2,3,5]){const v=[100,80,600/zoom,340/zoom],scale=zoom;const data=items.map(p=>L.toBaseScreen(p,v,scale));
 const obs=[{x:270,y:170,w:50,h:40}];const result=L.layoutBaseMarkers(data,obs,600,340);
 assert(result.length===data.filter(p=>p.x>=0&&p.x<=600&&p.y>=0&&p.y<=340).length,'All visible bases retained');
 for(const p of result){assert(p.pinBox.x>=0&&p.pinBox.y>=0&&p.pinBox.x+p.pinBox.w<=600&&p.pinBox.y+p.pinBox.h<=340,'Pin in screen');assert(p.pinBox.w===18&&p.pinBox.h===18,'Constant pin');if(p.labelBox){assert(p.labelBox.w===80&&p.labelBox.h===32,'Constant label');assert(!obs.some(b=>overlap(p.labelBox,b)>0),'Avoid obstacles');assert(!result.some(q=>overlap(p.labelBox,q.pinBox)>0),'Avoid all pins');assert(!result.some(q=>q.id!==p.id&&q.labelBox&&overlap(p.labelBox,q.labelBox)>0),'No overlapping labels')}}
 }
 assert(L.layoutBaseMarkers(items,[],10,10).length===0,'Hidden map safe');return checks;
}
console.log(checkBaseLayout(L)+' base layout checks passed');
