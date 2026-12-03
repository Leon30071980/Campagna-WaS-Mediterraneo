// v2.78 — order naval inventory by type, PCP, hull, class and name.
export function comparePortInventory(a,b,types,ruleOf,classOf){
 const type=u=>String(u?.tipo||'').trim().toUpperCase();
 const rank=u=>{const i=types.indexOf(type(u));return i<0?types.length:i};
 const num=v=>Number.isFinite(Number(v))?Number(v):0;
 const cmp=(x,y)=>String(x||'').localeCompare(String(y||''),'it',{numeric:true,sensitivity:'base'});
 return rank(a)-rank(b)||cmp(type(a),type(b))||num(ruleOf(b)?.pcp)-num(ruleOf(a)?.pcp)||num(b?.maxHull)-num(a?.maxHull)||cmp(classOf(a),classOf(b))||cmp(a?.nome,b?.nome);
}
