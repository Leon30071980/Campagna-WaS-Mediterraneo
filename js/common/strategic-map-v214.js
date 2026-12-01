// Mare Nostrum v2.14 — corrected variant A, calibrated against the actual 1305 x 731 raster.
// Cartographic only: all port-zone assignments, distances and Nhost protocols unchanged.
export const MAP_SECTORS=Object.freeze({"occidente":[[0,0],[450,0],[450,210],[445,280],[465,330],[465,731],[0,731]],"tirreno":[[450,0],[540,0],[540,80],[550,115],[575,150],[595,180],[620,210],[650,238],[680,250],[687,260],[680,290],[660,320],[650,340],[620,360],[580,350],[560,331],[520,330],[465,330],[445,280],[450,210]],"centrale":[[465,330],[520,330],[560,331],[580,350],[620,360],[650,340],[660,320],[680,290],[687,260],[720,277],[755,288],[805,220],[830,205],[800,250],[808,295],[820,333],[832,363],[835,391],[860,414],[865,445],[925,445],[925,731],[465,731]],"adriatico":[[540,0],[830,0],[830,205],[805,220],[755,288],[720,277],[687,260],[680,250],[650,238],[620,210],[595,180],[575,150],[550,115],[540,80]],"egeo":[[830,0],[1050,0],[1050,275],[1015,367],[950,445],[925,445],[865,445],[860,414],[835,391],[832,363],[820,333],[808,295],[800,250],[830,205]],"levante":[[1050,0],[1305,0],[1305,731],[925,731],[925,445],[950,445],[1015,367],[1050,275]]});
export const MAP_CENTERS=Object.freeze({"occidente":[300,300],"tirreno":[555,270],"centrale":[700,450],"adriatico":[685,202],"egeo":[908,307],"levante":[1060,472]});
export const MAP_ZONE_COLORS=Object.freeze({"occidente":"#327da8","tirreno":"#279b90","centrale":"#d5a43d","adriatico":"#9c80bb","egeo":"#cf7467","levante":"#749d64"});
function inside(x,y,p){let ok=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok}return ok}
export function mediterraneanMask(pix,W,H){
 const core=new Uint8Array(W*H),seen=new Uint8Array(W*H),q=new Int32Array(W*H);
 // The mask excludes the Atlantic, Marmara/Black Sea and Red Sea, and thin political borders.
 const limit=[[85,345],[98,326],[125,250],[160,130],[300,0],[850,0],[880,175],[930,240],[1020,220],[1190,240],[1305,290],[1305,530],[1200,525],[1140,542],[1116,540],[1090,650],[1060,731],[0,731],[0,420],[75,355]];
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){let i=y*W+x;if(pix[i]!==255||!inside(x+.5,y+.5,limit))continue;if(pix[i-2]===255&&pix[i+2]===255&&pix[i-2*W]===255&&pix[i+2*W]===255&&pix[i-W-1]===255&&pix[i-W+1]===255&&pix[i+W-1]===255&&pix[i+W+1]===255)core[i]=1}
 let head=0,tail=0;const seed=300*W+300;if(!core[seed])throw Error("Maschera marina non disponibile");q[tail++]=seed;seen[seed]=1;
 while(head<tail){const i=q[head++];for(const n of [i-1,i+1,i-W,i+W])if(core[n]&&!seen[n]){seen[n]=1;q[tail++]=n}}
 const mask=new Uint8Array(W*H);
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(pix[i]!==255||!inside(x+.5,y+.5,limit))continue;for(let dy=-2;dy<=2&&!mask[i];dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=3&&seen[i+dy*W+dx]){mask[i]=1;break}}
 return mask;
}
export function sectorPolygon(id){return MAP_SECTORS[id]||[];}
export function pointInSector(p,poly){return inside(p[0],p[1],poly);}
