import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function escortRouteButtons332('),end=html.indexOf('function escortSegments330(',start);
assert(start>=0&&end>start);
function node(){return {attrs:{},children:[],classes:new Set(),setAttribute(k,v){this.attrs[k]=v},classList:{toggle(){}}}}
function add(parent,tag,text){const n=node();n.tag=tag;n.text=text;parent.children.push(n);return n}
function button(parent,label,fn){const n=add(parent,'button',label);n.click=fn;n.classList.toggle=(k,v)=>v?n.classes.add(k):n.classes.delete(k);return n}
const render=new Function('add','button',html.slice(start,end)+'\nreturn escortRouteButtons332')(add,button);
const picks=new Map([['DD2','0:0']]);let updates=0;
const c={st:{ship:'DD1'},options:[{key:'0:0',zones:['tirreno'],required:1000,budget:1200},{key:'1:1',zones:['ionio'],required:900,budget:1200}]};
const group=render(node(),c,picks,()=>updates++,x=>x);
const [a,b,clear]=group.children;
assert.equal(group.attrs.role,'group');
assert.equal(clear.attrs['aria-pressed'],'true');
a.click();assert.equal(picks.get('DD1'),'0:0');assert(a.classes.has('primary'));assert.equal(clear.attrs['aria-pressed'],'false');
b.click();assert.equal(picks.get('DD1'),'1:1');assert(!a.classes.has('primary'));assert(b.classes.has('primary'));
b.click();assert(!picks.has('DD1'));assert(clear.classes.has('primary'));
a.click();clear.click();assert(!picks.has('DD1'));assert.equal(picks.get('DD2'),'0:0');assert.equal(updates,5);
assert.equal(a.children[0].text,'1000/1200 NM');
picks.set('DD1','1:1');assert.equal(render(node(),c,picks,()=>{},x=>x).children[1].attrs['aria-pressed'],'true');
assert(html.includes('escortRouteButtons332(row,v,state.escortPicks,updateCoverage)'));
assert(!html.includes("select(row,'Tratto di scorta'"));
console.log('Escort buttons: single selection, toggle, clear, redraw, independent ships, range labels and coverage callback OK');
