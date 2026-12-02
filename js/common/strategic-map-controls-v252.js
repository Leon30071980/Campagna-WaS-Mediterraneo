// v2.52 — strategic map coordinates estimated from 095 airfield coordinates and nearby reference ports.
export const AIRPORT_MAP=Object.freeze({
 "alexandria-aboukir": {
  "x": 1062,
  "y": 538,
  "name": "Aboukir",
  "lat": 31.32,
  "lon": 30.06
 },
 "algiers-maison-blanche": {
  "x": 321,
  "y": 366,
  "name": "Maison Blanche",
  "lat": 36.69,
  "lon": 3.22
 },
 "athens-eleusis": {
  "x": 859,
  "y": 333,
  "name": "Eleusi",
  "lat": 38.06,
  "lon": 23.56
 },
 "benghazi-benina": {
  "x": 783,
  "y": 538,
  "name": "Benina",
  "lat": 32.1,
  "lon": 20.27
 },
 "bizerte-sidi-ahmed": {
  "x": 498,
  "y": 366,
  "name": "Sidi Ahmed",
  "lat": 37.25,
  "lon": 9.79
 },
 "bone-les-salines": {
  "x": 444,
  "y": 376,
  "name": "Les Salines",
  "lat": 36.82,
  "lon": 7.81
 },
 "brindisi-campo-casale": {
  "x": 713,
  "y": 260,
  "name": "Campo Casale",
  "lat": 40.66,
  "lon": 17.95
 },
 "cagliari-elmas": {
  "x": 482,
  "y": 298,
  "name": "Elmas",
  "lat": 39.25,
  "lon": 9.05
 },
 "castelvetrano": {
  "x": 578,
  "y": 355,
  "name": "Castelvetrano",
  "lat": 37.69,
  "lon": 12.79
 },
 "catania-gerbini": {
  "x": 633,
  "y": 364,
  "name": "Gerbini",
  "lat": 37.44,
  "lon": 14.93
 },
 "comiso": {
  "x": 625,
  "y": 379,
  "name": "Comiso",
  "lat": 37,
  "lon": 14.61
 },
 "crete-maleme": {
  "x": 876,
  "y": 418,
  "name": "Maleme",
  "lat": 35.53,
  "lon": 23.83
 },
 "gibraltar-north-front": {
  "x": 93,
  "y": 343,
  "name": "North Front",
  "lat": 36.15,
  "lon": -5.35
 },
 "grosseto": {
  "x": 547,
  "y": 185,
  "name": "Grosseto",
  "lat": 42.76,
  "lon": 11.07
 },
 "lydda": {
  "x": 1188,
  "y": 491,
  "name": "Lydda",
  "lat": 32.01,
  "lon": 34.89
 },
 "malta-hal-far": {
  "x": 622,
  "y": 418,
  "name": "Hal Far",
  "lat": 35.82,
  "lon": 14.51
 },
 "malta-luqa": {
  "x": 621,
  "y": 416,
  "name": "Luqa",
  "lat": 35.86,
  "lon": 14.48
 },
 "malta-ta-qali": {
  "x": 620,
  "y": 415,
  "name": "Ta Qali",
  "lat": 35.89,
  "lon": 14.42
 },
 "mersa-matruh-airfield": {
  "x": 981,
  "y": 548,
  "name": "Mersa Matruh",
  "lat": 31.33,
  "lon": 27.22
 },
 "naples-capodichino": {
  "x": 620,
  "y": 251,
  "name": "Capodichino",
  "lat": 40.89,
  "lon": 14.29
 },
 "nicosia": {
  "x": 1131,
  "y": 400,
  "name": "Nicosia",
  "lat": 35.15,
  "lon": 33.28
 },
 "oran-la-senia": {
  "x": 214,
  "y": 385,
  "name": "La Sénia",
  "lat": 35.62,
  "lon": -0.62
 },
 "palermo-boccadifalco": {
  "x": 593,
  "y": 340,
  "name": "Boccadifalco",
  "lat": 38.11,
  "lon": 13.31
 },
 "rhodes-maritsa": {
  "x": 984,
  "y": 380,
  "name": "Maritsa",
  "lat": 36.38,
  "lon": 28.11
 },
 "taranto-grottaglie": {
  "x": 698,
  "y": 264,
  "name": "Grottaglie",
  "lat": 40.52,
  "lon": 17.4
 },
 "tirana": {
  "x": 757,
  "y": 234,
  "name": "Tirana",
  "lat": 41.41,
  "lon": 19.72
 },
 "tobruk-el-adem": {
  "x": 884,
  "y": 539,
  "name": "El Adem",
  "lat": 31.86,
  "lon": 23.91
 },
 "tripoli-castel-benito": {
  "x": 582,
  "y": 522,
  "name": "Castel Benito",
  "lat": 32.66,
  "lon": 13.16
 },
 "tunis-el-aouina": {
  "x": 507,
  "y": 380,
  "name": "El Aouina",
  "lat": 36.85,
  "lon": 10.23
 }
});
export function clampViewport(v,w=1305,h=731,max=5){
 const width=Math.max(w/max,Math.min(w,Number(v[2])||w)),height=width*h/w;
 return [Math.max(0,Math.min(w-width,Number(v[0])||0)),Math.max(0,Math.min(h-height,Number(v[1])||0)),width,height];
}
export function zoomViewport(v,x,y,factor,w=1305,h=731){
 const old=clampViewport(v,w,h),next=Math.max(w/5,Math.min(w,old[2]*factor)),ratio=next/old[2];
 return clampViewport([x-(x-old[0])*ratio,y-(y-old[1])*ratio,next,next*h/w],w,h);
}
export function panViewport(v,dx,dy,w=1305,h=731){return clampViewport([v[0]-dx,v[1]-dy,v[2],v[3]],w,h);}
export function airportPublicSummary(f,side,wings){const own=f.owner===side;return {own,used:own?wings.filter(w=>!w.carrierShip&&w.baseId===f.id).length:null,slots:f.slots};}
