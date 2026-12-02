import {readFileSync} from 'node:fs';
function testGesture(code){
 let callbacks={},moves=[],captures=new Set(),cls=new Set(),closed=0,stopped=0,prevented=0;
 const m={addEventListener(n,f,o){(callbacks[n]??=[]).push(f)},setPointerCapture(id){captures.add(id)},hasPointerCapture(id){return captures.has(id)},releasePointerCapture(id){captures.delete(id)},classList:{add(x){cls.add(x)},remove(x){cls.delete(x)}},getScreenCTM(){return {inverse(){return {}}}},createSVGPoint(){return {matrixTransform(){return {x:this.x,y:this.y}}}}};
 const run=new Function('m','closeZonePopup','showHover','setViewport','panViewport','zoomViewport','mapPointer','tip','hoverStatus','zoneName','mapAirSummary','viewport','MAP_W','MAP_H',code);
 run(m,()=>closed++,()=>{},v=>moves.push(v),(_,dx,dy)=>[dx,dy],()=>[],()=>({id:'',q:{x:0,y:0}}),{setAttribute(){}},{},x=>x,()=>({}),[0,0,500,300],1305,731);
 function fire(n,more={}){const e={pointerId:1,pointerType:'mouse',button:0,buttons:1,clientX:10,clientY:10,detail:1,target:{closest(){return null}},preventDefault(){prevented++},stopImmediatePropagation(){stopped++},...more};for(const f of callbacks[n]||[])f(e)}
 function check(ok,msg){if(!ok)throw Error(msg)}
 fire('pointerdown');fire('pointermove',{clientX:12});fire('pointerup',{buttons:0});fire('click');
 check(moves.length===0&&stopped===0&&captures.size===0,'Short click');
 fire('pointerdown');fire('pointermove',{clientX:16,clientY:20});check(moves.length===1&&captures.has(1)&&cls.has('v252-dragging'),'Left drag starts');fire('pointermove',{clientX:18,clientY:23});fire('pointerup',{buttons:0});fire('click');check(moves.length===2&&stopped===1&&captures.size===0&&!cls.size,'Drag release suppresses click');
 fire('pointerdown');fire('pointerup',{buttons:0});fire('click');check(stopped===1,'Next normal click');
 fire('pointerdown',{button:1,buttons:4});fire('pointermove',{button:-1,buttons:4,clientX:13});fire('pointerup',{button:1,buttons:0});check(moves.length===3&&captures.size===0,'Middle preserved');
 fire('pointerdown');fire('pointermove',{clientX:20});fire('pointercancel',{buttons:0});fire('click',{detail:0});check(stopped===1&&captures.size===0,'Keyboard after cancellation');
 fire('pointerdown');fire('pointerleave');fire('pointermove',{clientX:30});check(moves.length===4,'Leave before drag');
 fire('pointerdown',{pointerType:'touch'});fire('pointermove',{pointerType:'touch',clientX:30});check(moves.length===4,'Touch unchanged');
 return 7;
}
const s=readFileSync(new URL('../index.html',import.meta.url),'utf8');const start=s.indexOf(' let drag=null,suppressDragClick=false;'),end=s.indexOf(" add(parent,'small','Carta originale",start);if(start<0||end<0)throw Error('Missing handler');console.log(testGesture(s.slice(start,end))+' gesture checks passed');
