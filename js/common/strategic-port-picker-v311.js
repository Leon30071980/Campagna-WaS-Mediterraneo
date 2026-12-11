export function orderPortPickerShips(items,typeOrder,classOf){
 const type=u=>String(u?.tipo||'ALTRO').trim().toUpperCase()||'ALTRO';
 const cls=u=>String(classOf(u)||'').trim();
 const points=u=>u?.pt!==null&&u?.pt!==undefined&&u?.pt!==''&&Number.isFinite(Number(u.pt))?Number(u.pt):-Infinity;
 const alphabet=(a,b)=>a.localeCompare(b,'it',{numeric:true,sensitivity:'base'});
 const ranks=new Map(typeOrder.map((t,i)=>[t,i])),groups=new Map();
 const key=u=>JSON.stringify([type(u),cls(u)]);
 for(const u of items){const k=key(u);groups.set(k,Math.max(groups.get(k)??-Infinity,points(u)))}
 return [...items].sort((a,b)=>{
  const t=(ranks.get(type(a))??typeOrder.length)-(ranks.get(type(b))??typeOrder.length)||alphabet(type(a),type(b));
  if(t)return t;
  if(cls(a)!==cls(b)){if(!cls(a)||!cls(b))return cls(a)?-1:1;const av=groups.get(key(a)),bv=groups.get(key(b));if(av!==bv)return av>bv?-1:1;return alphabet(cls(a),cls(b))||cls(a).localeCompare(cls(b));}
  const av=points(a),bv=points(b);return (av===bv?0:av>bv?-1:1)||alphabet(String(a.nome||''),String(b.nome||''));
 });
}
