// Each check gets its own module state, including route configuration and UI fixtures.
const {readdirSync}=require('node:fs');
const {join}=require('node:path');
const {spawnSync}=require('node:child_process');
const checks=readdirSync(__dirname).filter(f=>/^check-.*\.mjs$/.test(f)).sort();
if(!checks.length)throw Error('Nessun test trovato');
const failed=[];
for(const file of checks){
 const result=spawnSync(process.execPath,[join(__dirname,file)],{
  cwd:join(__dirname,'..'),encoding:'utf8',timeout:60000
 });
 if(result.status===0)continue;
 failed.push(file);
 console.error(file,result.error||result.signal||'',result.stdout,result.stderr);
}
console.log((checks.length-failed.length)+'/'+checks.length+' test superati.');
if(failed.length){
 console.error('Test falliti',failed.join(', '));
 process.exitCode=1;
}
