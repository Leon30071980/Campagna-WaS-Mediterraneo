import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const helper=html.slice(html.indexOf('function battleDeploymentPanels365('),html.indexOf('// v3.66 — palette originale'));
new Function(helper+"\nconst assert=(ok,msg)=>{if(!ok)throw Error(msg)};\nconst node=(tag,txt,cls)=>({tag,txt,cls,children:[]});\nconst add=(p,tag,txt,cls)=>{const n=node(tag,txt,cls);p.children.push(n);return n};\nconst root=node('div');\nconst entries=battleDeploymentEntries365([{entryTurn:3},{id:'a'}],[{entryTurn:5},{entryTurn:3}]);\nassert(entries.join(',')==='3,1,5,3','turni originali');\nconst panels=battleDeploymentPanels365(root,entries);\nassert([...panels.keys()].join(',')==='1,3,5','ordine e turni aggiuntivi');\nassert(root.children.length===1&&root.children[0].children.length===3,'pannelli distinti');\nconst empty=battleDeploymentPanels365(node('div'),[3]);\nassert(empty.get(1).children[1].txt==='Nessuna unità impegnata.','iniziale vuoto');\nassert(empty.get(3).children.length===1,'rinforzi non vuoti');")();
assert(html.includes("p.classList.add('battle-resolution-365')"));
assert(html.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));
assert(html.includes('@media(max-width:760px){.v2-grid .battle-deployments-365{grid-template-columns:minmax(0,1fr)}}'));
console.log('Pannelli iniziali, rinforzi, turni aggiuntivi e layout responsive verificati.');
