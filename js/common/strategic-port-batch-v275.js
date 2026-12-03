// v2.75 — selection is local until an entire batch is validated.
export function portBatchStatus(pool,selected,free){
 const byName=new Map(pool.map(u=>[u.name,u])),names=[...new Set(selected)],capacity=Number(free);
 let cost=0,valid=Number.isFinite(capacity)&&capacity>=0;
 const hulls=new Set();
 for(const name of names){const u=byName.get(name);if(!u||!Number.isFinite(u.pcp)||u.pcp<=0||hulls.has(u.hull)){valid=false;continue}hulls.add(u.hull);cost+=u.pcp}
 const remaining=capacity-cost;
 return {count:names.length,cost,remaining,valid:valid&&remaining>=0,canAdd:valid&&remaining>=0&&names.length>0};
}
export function fitsPortBatch(pool,selected,name,free){
 if(selected.has(name))return true;
 return portBatchStatus(pool,[...selected,name],free).canAdd;
}
