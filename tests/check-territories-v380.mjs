import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readMapRaster} from './helpers/map-raster.mjs';
import {territoryDisplayCodes,eligibleRegions,easternFront} from '../js/common/territories-v380.js';
import {mapSupplyData,supplyLines} from '../js/common/strategic-map-supply-v320.js';

const {W,H,pix}=readMapRaster(),before=Uint8Array.from(pix),codes=territoryDisplayCodes(pix,W,H);
assert.deepEqual(Uint8Array.from(pix),before);
for(const [x,y,region] of [[125,420,24],[79,366,6],[755,240,25],[1195,464,26],[1184,572,27],[1116,540,27],[1065,542,12],[1218,500,19]]){
 assert.equal(codes[y*W+x],region,'region at '+x+','+y);
}
const html=readFileSync('index.html','utf8');
const owners=Function('return '+html.match(/function territoryOwners[^]*?\n}/)[0])();
for(const t of [6,7,8]){
 const o=owners(t,[{id:'valona',owner:'allies'},{id:'port-said',owner:'axis'}]);
 assert.equal(o[24],t>=7?'allies':'neutral');
 assert.equal(o[6],'neutral');
 assert.equal(o[25],'allies');
 assert.equal(o[2],'axis');
 assert.equal(o[27],'axis');
 assert.equal(o[26],'allies');
}
const rows=['egypt','portsaid','palestine','greece','albania','algeria',...Array.from({length:11},(_,i)=>'r'+i)].map((id,i)=>({
 id,owner:i===3||i===4?'axis':'allies',ports:[['alessandria','port-said','haifa'][i]||id],amphibiousOpportunity:true
}));
const old=[{...rows[0],ports:['alessandria','port-said']},...rows.slice(3)];
assert(!easternFront(old));
assert(!eligibleRegions(old,'axis')[0].amphibiousOpportunity);
assert(easternFront(rows));
assert(!easternFront([...rows.slice(1),rows[1]]));
const may=(i,side='axis')=>eligibleRegions(rows,side)[i].amphibiousOpportunity;
assert(!may(5));assert(!may(4,'allies'));rows[3].owner='neutral';assert(may(4,'allies'));
assert(!may(1)&&!may(2));rows[0].owner='axis';assert(may(1)&&!may(2));
rows[1].owner='axis';assert(may(2));rows[2].amphibiousOpportunity=false;assert(!may(2));
const ports=[{id:'port-said',owner:'allies'}],regions=[{...rows[1],name:'Port Said',owner:'allies',redSea:true,stock:0,max:0,need:0,capacity:100,shortages:0}];
const supplies=side=>mapSupplyData(ports,regions,[],[],side,{}).get('port-said');
assert(!supplies('axis'));
const lines=supplyLines(supplies('allies')).join(' ');
assert.match(lines,/Mar Rosso/);assert.doesNotMatch(lines,/Scorte|PRF/);
