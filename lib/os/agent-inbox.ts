import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {packetSchema,type Packet} from './agents';
export function localAgentInbox(){
 const folder=resolve('.commerce/os-agent-inbox');if(!existsSync(folder))return {pending:0,latest:null as Packet|null};
 const files=readdirSync(folder).filter(v=>/^[0-9a-f-]{36}\.json(?:\.imported)?$/i.test(v));
 const packets=files.flatMap(name=>{try{return [packetSchema.parse(JSON.parse(readFileSync(join(folder,name),'utf8')))];}catch{return [];}}).sort((a,b)=>b.researchedAt.localeCompare(a.researchedAt));
 return {pending:files.filter(v=>v.endsWith('.json')).length,latest:packets[0]||null};
}
