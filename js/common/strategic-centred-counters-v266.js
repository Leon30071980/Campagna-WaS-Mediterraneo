// v2.66 — a sector's formation cards move as one compact, centred block.
export function gridOffsets(dimensions,columns,gap=10){
 if(!dimensions.length||!Number.isInteger(columns)||columns<1)return [];
 const rows=[];for(let i=0;i<dimensions.length;i+=columns)rows.push(dimensions.slice(i,i+columns));
 const widths=Array.from({length:Math.min(columns,dimensions.length)},(_,c)=>Math.max(...rows.map(r=>r[c]?.w||0)));
 const heights=rows.map(r=>Math.max(...r.map(d=>d.h)));
 const totalH=heights.reduce((s,h)=>s+h,0)+gap*(rows.length-1);
 let y=-totalH/2;const out=[];
 for(let i=0;i<rows.length;i++){
  const row=rows[i],totalW=widths.slice(0,row.length).reduce((s,w)=>s+w,0)+gap*(row.length-1);
  let x=-totalW/2;
  for(let j=0;j<row.length;j++){const d=row[j];out.push({x:x+(widths[j]-d.w)/2,y:y+(heights[i]-d.h)/2,w:d.w,h:d.h});x+=widths[j]+gap}
  y+=heights[i]+gap;
 }
 return out;
}
export function columnOptions(n){
 if(n<=0)return [];
 if(n<=3)return [...new Set([1,n,2])].filter(v=>v<=n);
 const ideal=Math.ceil(Math.sqrt(n));
 return [...new Set([ideal,ideal-1,ideal+1,1,n,...Array.from({length:n},(_,i)=>i+1)])].filter(v=>v>=1&&v<=n);
}
// Translate a whole block, never move its members independently.
export function bestCentredBlock(dimensions,anchor,positions,evaluate,{gap=10}={}){
 if(!dimensions.length)return null;
 let best=null,score=Infinity;
 for(const cols of columnOptions(dimensions.length)){
  const rel=gridOffsets(dimensions,cols,gap);
  const w=Math.max(...rel.map(b=>b.x+b.w))-Math.min(...rel.map(b=>b.x)),h=Math.max(...rel.map(b=>b.y+b.h))-Math.min(...rel.map(b=>b.y));
  // Prefer one column for up to three TFs, a balanced grid for larger groups.
  const shape=dimensions.length<=3?(cols===1?0:cols===dimensions.length?9:15):Math.abs(cols-Math.ceil(Math.sqrt(dimensions.length)))*8;
  const constant=shape+Math.max(w,h)*.045;
  for(const [x,y] of positions){
   const dist=Math.hypot(x-anchor[0],y-anchor[1]),base=dist+constant;
   if(base>=score)continue;
   const boxes=rel.map(b=>({x:b.x+x,y:b.y+y,w:b.w,h:b.h}));
   let v=base;for(const b of boxes){v+=evaluate(b);if(v>=score)break}
   if(v<score){score=v;best={boxes,columns:cols,centre:[x,y],score}}
  }
 }
 return best;
}
