import * as L from '../js/common/strategic-tactical-scale-v255.js';
import {readFileSync} from 'node:fs';
function checkTacticalScale(L,trim,update){
 let checks=0;const eq=(a,b,msg)=>{if(Math.abs(a-b)>1e-8)throw Error(msg+': '+a+' != '+b);checks++};
 const b={x:200,y:100,w:80,h:50},path=[[0,125],[120,125],[240,125]];
 for(const width of [650,1000,1305,1700])for(const zoom of [1,1.5,2,3,5]){
 const scale=width/1305*zoom,v=[0,0,1305/zoom,731/zoom],k=L.tacticalScale(v,scale),q=L.scaledTacticalBox(b,k),ref=Math.min(width/1305,1);
 eq(q.w*scale,b.w*ref,'constant width');eq(q.h*scale,b.h*ref,'constant height');eq(q.x+q.w/2,240,'fixed x');eq(q.y+q.h/2,125,'fixed y');eq(3.8*k*scale,3.8*ref,'constant stroke');eq(Number(L.scaledDash('8 5',k).split(' ')[0])*scale,8*ref,'constant dash');
 const t=trim(path,q);eq(t.at(-1)[0],q.x,'arrow touches new left edge');eq(t.at(-1)[1],125,'arrow y');
 // Simulate the real update function for cards, route text, outlines, line and dashed arrow.
 const mock=()=>({attrs:{},setAttribute(n,v){this.attrs[n]=v}});
 const card=mock(),label=mock(),line=mock(),outline=mock(),dot=mock();
 const fn=new Function('tacticalCards','tacticalLabels','routeStrokes','assemblyRoutes','tacticalTransform','scaledTacticalBox','scaledDash','trimCounterArrow','points',update+'\nreturn updateTacticalScale;')([{node:card,box:b}],[{node:label,box:b}],[{node:line,width:3.8,dash:'8 5'},{node:outline,width:6.4},{node:dot,width:1,radius:4}],[{nodes:[line,outline],points:path,box:b}],L.tacticalTransform,L.scaledTacticalBox,L.scaledDash,trim,p=>p.map(a=>a.join(',')).join(' '));
 fn(k);if(card.attrs.transform!==L.tacticalTransform(b,k)||label.attrs.transform!==card.attrs.transform)throw Error('Card and route labels not transformed');checks+=2;
 eq(Number(line.attrs['stroke-width'])*scale,3.8*ref,'rendered stroke');eq(Number(dot.attrs.r)*scale,4*ref,'rendered dot');if(line.attrs.points!==outline.attrs.points||line.attrs.points!==t.map(a=>a.join(',')).join(' '))throw Error('Route endpoint update');checks++;
 }
 return checks;
}
const s=readFileSync(new URL('../index.html',import.meta.url),'utf8');const a=s.indexOf('function trimCounterArrow('),b=s.indexOf('\nlet mapRaster=',a),c=s.indexOf(' function updateTacticalScale(k){'),d=s.indexOf(' // Draw operational routes',c);const trim=new Function(s.slice(a,b)+'\nreturn trimCounterArrow;')();console.log(checkTacticalScale(L,trim,s.slice(c,d))+' tactical scale checks passed');
