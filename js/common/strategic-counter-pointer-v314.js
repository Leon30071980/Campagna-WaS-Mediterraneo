export function freeCounterBox(box,point,width=1305,height=731){
 if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite))return null;
 return {...box,x:Math.max(3,Math.min(width-box.w-3,point[0]-box.w/2)),y:Math.max(3,Math.min(height-box.h-3,point[1]-box.h/2))};
}
export function bindCounterPointer(node,handlers,host=window){
 let gesture=null;
 const clean=()=>{host.removeEventListener('pointermove',move,true);host.removeEventListener('pointerup',finish,true);host.removeEventListener('pointercancel',cancel,true);host.removeEventListener('blur',cancel,true);};
 function move(e){if(!gesture||e.pointerId!==gesture.id)return;const d=gesture;if(!d.active&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<3)return;if(!d.active){d.active=true;handlers.start(d,e);}e.preventDefault();e.stopPropagation();handlers.move(d,e);}
 function finish(e){if(!gesture||e.pointerId!==gesture.id)return;const d=gesture;if(!d.active&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>=3)move(e);if(d.active){e.preventDefault();e.stopPropagation();handlers.move(d,e);}gesture=null;clean();handlers.end(d,e,d.active);}
 function cancel(e){if(!gesture||(e.pointerId!=null&&e.pointerId!==gesture.id))return;const d=gesture;gesture=null;clean();handlers.end(d,e,false);}
 function down(e){if(e.button!==0||gesture)return;const data=handlers.pick(e);if(!data)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,active:false,...data};host.addEventListener('pointermove',move,{capture:true,passive:false});host.addEventListener('pointerup',finish,{capture:true,passive:false});host.addEventListener('pointercancel',cancel,true);host.addEventListener('blur',cancel,true);handlers.press(gesture,e);e.stopPropagation();}
 node.addEventListener('pointerdown',down,true);
 return ()=>{cancel({});node.removeEventListener('pointerdown',down,true);};
}
