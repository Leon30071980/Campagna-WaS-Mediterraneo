// v2.70 — three player-facing naval missions; preserve existing server roles.
export const NAVAL_MISSIONS=Object.freeze([Object.freeze(['pattugliamento','Pattugliamento']),Object.freeze(['intercettazione','Intercettazione']),Object.freeze(['scorta-convoglio','Scorta Convoglio'])]);
export const CONVOY_ROLES=Object.freeze([Object.freeze(['convoglio','Nuovo convoglio — scorta principale']),Object.freeze(['scorta','Aggregazione a un convoglio — scorta di tratta'])]);
export function missionCategory(role){return role==='convoglio'||role==='scorta'?'scorta-convoglio':role}
export function missionLabel(role){return NAVAL_MISSIONS.find(([id])=>id===missionCategory(role))?.[1]||role}
export function missionRole(category,convoyRole='convoglio'){if(category==='scorta-convoglio'){if(!CONVOY_ROLES.some(([id])=>id===convoyRole))throw Error('Modalità scorta non valida');return convoyRole}if(category==='pattugliamento'||category==='intercettazione')return category;throw Error('Missione navale non valida')}
