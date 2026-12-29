import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readMapRaster} from './helpers/map-raster.mjs';
import {mediterraneanMask} from '../js/common/strategic-map-v234.js';

const html=readFileSync('index.html','utf8');
const src=html.match(/from '([^']*balkans\.js[^']*)'/)[1];
const [major,minor]=new URL(src,'https://example.test/').searchParams.get('v').split('.').map(Number);
assert(major>3||(major===3&&minor>=79),'Versione del modulo precedente ai confini uniformi');
const {balkans1940,dalmatia}=await import('../'+src);
const {W,H,pix}=readMapRaster(),sea=mediterraneanMask(pix,W,H);
const rgba=new Uint8ClampedArray(pix.length*4);
pix.forEach((v,k)=>rgba[4*k]=v);
for(const partition of [false,true]){
 const map=pix.slice();
 if(!partition)for(const [k,v] of balkans1940(rgba,sea))map[k]=v;
 for(const [k,v] of dalmatia(rgba,sea,partition))map[k]=v;
 const at=(x,y)=>map[y*W+x];
 // White pixels must separate both sides even before they receive faction colours.
 for(let y=73;y<296;y++)for(let x=700;x<920;x++){
  const k=y*W+x;
  if(sea[k])assert.equal(map[k],pix[k]);
  for(const n of [k+1,k+W]){
   assert(map[k]===255||map[n]===255||map[k]===map[n],'Confine aperto '+x+','+y);
  }
 }
 if(!partition){
  // West to east across Albania, then north to south across Macedonia.
  assert.deepEqual([768,769,770,771,772,773].map(x=>at(x,216)),[2,2,255,255,16,16]);
  assert.deepEqual([238,239,240,241,242].map(y=>at(810,y)),[16,255,255,255,13]);
  for(const y of [247,249,251,259,261,263,267]){
   const row=Array.from({length:24},(_,j)=>at(777+j,y));
   assert.match(row.join(','),/^(2,)+(255,){2,3}13(,13)*$/);
  }
  for(const [x,y] of [[787,245],[835,231],[818,133]])assert.equal(at(x,y),255);
 }
}
