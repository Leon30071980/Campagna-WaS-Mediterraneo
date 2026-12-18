import assert from 'node:assert/strict';
import {html,between,evaluate,el,add,button,select} from './helpers/command.mjs';
const render=evaluate(between('function escortShield352(','function escortSegments330('),
 {add,button,select,document:{createElementNS:(_,tag)=>el(tag)}},'escortRouteButtons332');
const opts=[
 {key:'0:1',start:0,end:1,zones:['tirreno','ionio'],required:1100,budget:1200},
 {key:'0:0',start:0,end:0,zones:['tirreno'],required:1000,budget:1200},
 {key:'1:1',start:1,end:1,zones:['ionio'],required:900,budget:1200}
];
const picks=new Map([['DD2','0:0']]);let updates=0;
function draw(options=opts){
 return render(el('div'),{st:{ship:'DD1'},options},picks,()=>updates++,x=>x,2);
}
const group=draw();
const [none,full,partial,info,wrap]=group.children,menu=wrap.children[0];
assert.equal(group.attrs.role,'group');
assert.deepEqual([none,full,partial].map(b=>b.dataset.mode),['none','full','partial']);
for(const b of [none,full,partial])assert.equal(b.children[0].tag,'svg');
assert.equal(none.attrs['aria-pressed'],'true');
full.click();
assert.equal(picks.get('DD1'),'0:1');assert(full.classes.has('primary'));
assert(!info.hidden&&wrap.hidden);assert.match(info.textContent,/1100\/1200 NM/);
partial.click();
assert.equal(picks.get('DD1'),'0:0');assert(!full.classes.has('primary'));
assert(info.hidden&&!wrap.hidden);assert.equal(menu.children.length,2);
assert.match(menu.children[0].textContent,/1000\/1200 NM/);
menu.value='1:1';menu.onchange();assert.equal(picks.get('DD1'),'1:1');
const redrawn=draw();
assert.equal(redrawn.children[2].attrs['aria-pressed'],'true');
assert.equal(redrawn.children[4].children[0].value,'1:1');
none.click();assert(!picks.has('DD1'));assert(none.classes.has('primary'));
assert.equal(picks.get('DD2'),'0:0');assert.equal(updates,4);
const short=draw(opts.slice(1));assert(short.children[1].disabled);short.children[1].click();
assert(!picks.has('DD1'));assert(draw([opts[0]]).children[2].disabled);
assert.match(html,/escortRouteButtons332\(row,v,state\.escortPicks,updateCoverage,zoneName,route\.zones\.length\)/);
assert(!html.includes("select(row,'Tratto di scorta'"));
console.log('Scorte: intera rotta, tratti, esclusività, autonomia, selezione e deselezione OK');
