// v2.80 — hover labels share the persistent map label appearance and privacy.
export function basePopupLines(base,side){
 if(!base)return [];
 const lines=[base.name];
 if(base.owner===side&&base.count>0)lines.push(...(base.subtitleLines||[base.subtitle]).filter(Boolean));
 return lines;
}
export function basePopupBox(x,y,width,height,labelWidth,labelHeight){
 const w=Math.min(labelWidth,Math.max(0,width-8)),h=labelHeight;
 if(w<=0||height<h+8)return null;
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 return {x:clamp(x+14+w>width-4?x-w-14:x+14,4,width-w-4),y:clamp(y+18+h>height-4?y-h-12:y+18,4,height-h-4),w,h};
}
