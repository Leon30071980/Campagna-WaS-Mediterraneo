import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inflateSync} from 'node:zlib';

// Decode the campaign's non-interlaced, 8-bit grayscale territory raster.
export function readMapRaster(){
 const png=readFileSync(new URL('../../assets/common/maps/mediterranean-regions-v2.png',import.meta.url));
 const W=png.readUInt32BE(16),H=png.readUInt32BE(20),chunks=[];
 assert.equal(png[24],8);assert.equal(png[25],0);assert.equal(png[28],0);
 for(let i=8;i<png.length;){
  const n=png.readUInt32BE(i);
  if(png.toString('ascii',i+4,i+8)==='IDAT')chunks.push(png.subarray(i+8,i+8+n));
  i+=12+n;
 }
 const data=inflateSync(Buffer.concat(chunks)),pix=new Uint8Array(W*H);
 function paeth(a,b,c){
  const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
  return pa<=pb&&pa<=pc?a:pb<=pc?b:c;
 }
 for(let y=0;y<H;y++){
  const f=data[y*(W+1)];
  assert(f<=4);
  for(let x=0;x<W;x++){
   const i=y*W+x,a=x?pix[i-1]:0,b=y?pix[i-W]:0,c=x&&y?pix[i-W-1]:0;
   pix[i]=(data[y*(W+1)+x+1]+(f===0?0:f===1?a:f===2?b:f===3?(a+b)>>1:paeth(a,b,c)))&255;
  }
 }
 return {W,H,pix};
}
