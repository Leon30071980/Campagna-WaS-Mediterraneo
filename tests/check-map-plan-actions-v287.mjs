import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('function mapPlanActions('),html.indexOf('function mapView('));
const map=html.slice(html.indexOf('function mapView('),html.indexOf('function mapFleetDetails('));
const actions=map.indexOf('mapPlanActions(primary,parent)'),range=map.indexOf("select(filters,'Raggio task force'");
assert(actions>0&&map.indexOf('parent.insertBefore(primary,controls)')>=0);
assert(actions<range);
assert.ok(!html.includes("section(g,'Conferma pianificazione',true)"));
for(const [dirty,phase,plan_locked,submitted,busy,issues,saveDisabled,confirmDisabled] of [
 [false,'planning',false,false,false,[],true,false],
 [true,'planning',false,false,false,[],false,true],
 [true,'planning',false,false,false,['Fuori raggio'],true,true],
 [false,'planning',false,false,false,['Fuori raggio'],true,true],
 [false,'locked',true,false,false,[],true,true],
 [false,'planning',false,true,false,[],true,true],
 [true,'planning',false,false,true,[],true,true],
]){
 const buttons=[],calls=[],texts=[],draft={stations:[],forces:[],wings:[]};
 const context={dirty,busy,model:{own:{phase,plan_locked,submitted}},draft,locked:()=>plan_locked||phase!=='planning',ordinaryPlanIssues:()=>issues,
 add:(p,t,text)=>{if(text)texts.push(text);return {setAttribute(){}};},button:(p,label,fn,cls,disabled)=>{const b={label,fn,disabled,classList:{toggle(k,v){b[k]=v}}};buttons.push(b);return b;},run:fn=>fn(),mutate:(name,args)=>calls.push({name,args}),rev:()=>42,confirm:()=>true};
 vm.runInNewContext(code+'\nmapPlanActions({},{});',context);
 assert.equal(buttons.length,2);
 assert.equal(buttons[0]['v351-unsaved'],!saveDisabled);
 assert.equal(buttons[0].disabled,saveDisabled);assert.equal(buttons[1].disabled,confirmDisabled);
 if(!saveDisabled){buttons[0].fn();assert.equal(calls[0].name,'save_plan');assert.equal(calls[0].args.plan,draft);assert.equal(calls[0].args.rev,42)}
 if(!confirmDisabled){buttons[1].fn();assert.equal(calls[0].name,'submit_plan');assert.equal(calls[0].args.rev,42)}
 if(issues.length)assert.ok(texts.includes(issues[0]));
}
console.log('Map plan toolbar, state matrix and mutation handlers verified');
