import {readFileSync,mkdirSync,writeFileSync,readdirSync,renameSync,existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {packetSchema,dailyBrief} from '../lib/os/agents';
import {importResearch,snapshot} from '../lib/os/store';
import {closeCommerceStorage} from '../lib/commerce/database';
const folder=resolve('.commerce/os-agent-inbox');
async function main(){
 const [command,file]=process.argv.slice(2);
 if(command==='stage'){
  if(!file)throw new Error('Provide a packet file');const packet=packetSchema.parse(JSON.parse(readFileSync(resolve(file),'utf8').replace(/^\uFEFF/,'')));mkdirSync(folder,{recursive:true});const path=join(folder,packet.runId+'.json');if(!existsSync(path)&&!existsSync(path+'.imported'))writeFileSync(path,JSON.stringify(packet,null,2),'utf8');console.log(JSON.stringify({staged:packet.candidates.length,runId:packet.runId,path}));return;
 }
 if(command==='sync'){
  mkdirSync(folder,{recursive:true});const files=readdirSync(folder).filter(v=>/^[0-9a-f-]{36}\.json$/i.test(v));for(const name of files){const path=join(folder,name);const packet=packetSchema.parse(JSON.parse(readFileSync(path,'utf8')));const result=await importResearch(packet);renameSync(path,path+'.imported');console.log(JSON.stringify(result));}console.log(JSON.stringify({processed:files.length}));return;
 }
 if(command==='brief'){const state=await snapshot();const brief=dailyBrief(state.records);console.log(JSON.stringify({...brief,agentRuns:state.runs.length},null,2));return;}
 if(command==='list'){const files=existsSync(folder)?readdirSync(folder).filter(v=>/^[0-9a-f-]{36}\.json$/i.test(v)):[];console.log(JSON.stringify(files.map(name=>{const p=packetSchema.parse(JSON.parse(readFileSync(join(folder,name),'utf8')));return {runId:p.runId,count:p.candidates.length,agent:p.agent};})));return;}
 throw new Error('Use stage <packet.json>, sync, brief, or list');
}
main().catch(e=>{console.error('Agent operation failed:',e instanceof AggregateError?e.errors.map((item:NodeJS.ErrnoException)=>item.code||item.name).join(', '):e instanceof Error?(e as NodeJS.ErrnoException).code||e.message:'Unknown error');process.exitCode=1;}).finally(()=>closeCommerceStorage());
