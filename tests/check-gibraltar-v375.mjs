import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync('index.html','utf8');
const line=start=>html.split('\n').find(l=>l.startsWith(start));
const fn=name=>html.slice(html.indexOf('function '+name+'(')).split('\n}')[0]+'\n}';
const data=new Uint8ClampedArray(1305*731*4).fill(255);
const offset=(x,y)=>(y*1305+x)*4;
for(let y=320;y<=345;y++)for(let x=70;x<=93;x++)data[offset(x,y)]=1;
data[offset(90,351)]=6;
const ports=[{id:'gibilterra',owner:'allies'}];
const ctx={
 createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
 putImageData:out=>{ctx.image=out.data}
};
const render=runInNewContext([
 line('const MAP_W='),line('const MAP_PORTS='),line('const MAP_COLORS='),
 fn('territoryOwners'),fn('currentMapImage'),'currentMapImage'
].join('\n'),{
 model:{boot:{ports}},turn:()=>0,port:id=>ports.find(p=>p.id===id),
 dalmatianCoast:null,prewarBalkans:null,mapRaster:{data},mapIslandMask:null,mapCache:null,
 document:{createElement:()=>({getContext:()=>ctx,toDataURL:()=>ctx.image})}
});
const rgb=(pixels,x,y)=>Array.from(pixels.slice(offset(x,y),offset(x,y)+3));
const first=render();
assert.deepEqual(rgb(first,93,343),[130,171,221]);
assert.deepEqual(rgb(first,90,333),[130,171,221]); // Visible oltre il segnalino
assert.deepEqual(rgb(first,93,320),[192,192,192]);
assert.deepEqual(rgb(first,93,348),[255,255,255]);
assert.deepEqual(rgb(first,90,351),[192,192,192]);
assert.equal(render(),first);
ports[0].owner='axis';
assert.deepEqual(rgb(render(),93,343),[120,174,128]);
ports[0].owner='neutral';
assert.deepEqual(rgb(render(),93,343),[192,192,192]);
ports.pop();
assert.deepEqual(rgb(render(),93,343),[130,171,221]);
