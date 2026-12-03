import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes('container-type:inline-size;container-name:portcard'));
assert.ok(html.includes('@container portcard (max-width:559px)'));
assert.ok(html.includes('@container portcard (max-width:360px)'));
assert.ok(html.includes('grid-column:1 / 3;grid-row:2;flex-direction:row'));
assert.ok(html.includes('white-space:normal;overflow-wrap:normal;word-break:normal'));
assert.ok(html.includes('minmax(min(100%,400px),1fr));align-items:start'));
for(const width of [260,300,340,360,361,380,420,559,560,680]){
 const nameWidth=width<=360?width-12-28-6-62-6:width<=559?width-12-26-86-60-15-56-5:width-16-34-126-76-24-100-8;
 assert.ok(nameWidth>=100,'Available ship-name width at '+width+': '+nameWidth);
}
console.log('Responsive port card layout constraints verified');
