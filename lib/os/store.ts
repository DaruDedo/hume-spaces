import {randomUUID,createHash} from 'node:crypto';
import {db,transaction} from '@/lib/commerce/database';
import {recordSchema,todayIndia,type OsRecord,type Activity,type RecordInput} from './model';
import {crmEnquirySchema} from '@/lib/lead';
import {packetSchema,candidateKey,toRecord,type AgentRun} from './agents';

async function ready(){
 await db().prepare('CREATE TABLE IF NOT EXISTS os_agent_runs (id TEXT PRIMARY KEY, payload TEXT NOT NULL, created TEXT NOT NULL)').run();
 await db().prepare('CREATE TABLE IF NOT EXISTS os_records (id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT NOT NULL, created TEXT NOT NULL, updated TEXT NOT NULL)').run();
 await db().prepare('CREATE TABLE IF NOT EXISTS os_activity (id TEXT PRIMARY KEY, record_id TEXT NOT NULL, detail TEXT NOT NULL, created TEXT NOT NULL)').run();
}
type Row={id:string;payload:string;created:string;updated:string};
function unpack(row:Row):OsRecord{return {...recordSchema.parse(JSON.parse(row.payload)),id:row.id,created:row.created,updated:row.updated};}
export async function snapshot(){await ready();const rows=await db().prepare('SELECT id,payload,created,updated FROM os_records ORDER BY updated DESC').all<Row>();const activity=await db().prepare('SELECT id,record_id AS "recordId",detail,created FROM os_activity ORDER BY created DESC LIMIT 100').all<Activity>();const runs=await db().prepare("SELECT payload FROM os_agent_runs ORDER BY created DESC LIMIT 50").all<{payload:string}>();return {records:rows.map(unpack),activity,runs:runs.map(r=>JSON.parse(r.payload) as AgentRun)};}
async function get(id:string){const row=await db().prepare('SELECT id,payload,created,updated FROM os_records WHERE id=?').get<Row>(id);return row?unpack(row):undefined;}
async function write(input:RecordInput){
 const parsed=recordSchema.parse(input); const existing=parsed.id?await get(parsed.id):undefined;
 if(parsed.id&&!existing)throw new Error('Record not found');
 if(existing&&existing.kind!==parsed.kind)throw new Error('Record type cannot change');
 if(parsed.partnerId && (await get(parsed.partnerId))?.kind!=='partner')throw new Error('Partner not found');
 if(parsed.parent && (parsed.parent===parsed.id || !await get(parsed.parent)))throw new Error('Invalid linked record');
 if(existing?.kind==='order' && existing.commissionPaid && (existing.amount!==parsed.amount||existing.cost!==parsed.cost||existing.commissionRate!==parsed.commissionRate||existing.partnerId!==parsed.partnerId||parsed.status!=='Collected'||!parsed.commissionPaid))throw new Error('Settled commission terms cannot be changed');
 const id=parsed.id||randomUUID(), now=new Date().toISOString();
 await db().prepare('INSERT INTO os_records (id,kind,payload,created,updated) VALUES (?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated=excluded.updated').run(id,parsed.kind,JSON.stringify(parsed),existing?.created||now,now);
 await db().prepare('INSERT INTO os_activity (id,record_id,detail,created) VALUES (?,?,?,?)').run(randomUUID(),id,`${existing?'Updated':'Created'} ${parsed.kind}: ${parsed.name}${existing&&existing.status!==parsed.status?` (${existing.status} → ${parsed.status})`:''}`,now);
 return id;
}
export async function saveRecord(input:RecordInput){await ready();return transaction(()=>write(input));}
export async function captureEnquiry(input:unknown){
 const lead=crmEnquirySchema.parse(input), day=todayIndia();
 const key=createHash('sha256').update(JSON.stringify([day,lead.business.toLowerCase(),lead.name.toLowerCase(),lead.email.toLowerCase(),lead.phone.replace(/\D/g,''),lead.city.toLowerCase(),lead.industry,lead.area,lead.requirements])).digest('hex');
 await ready();
 await db().prepare('CREATE TABLE IF NOT EXISTS os_enquiry_receipts (id TEXT PRIMARY KEY, created TEXT NOT NULL)').run();
 return transaction(async()=>{
  const receipt=await db().prepare('INSERT INTO os_enquiry_receipts (id,created) VALUES (?,?) ON CONFLICT(id) DO NOTHING').run(key,day);
  if(!receipt.changes)return {duplicate:true};
  await write({kind:'lead',status:'New',name:lead.business,contact:lead.name,email:lead.email,phone:lead.phone,city:lead.city,category:lead.industry,source:'Website consultation',due:day,notes:`Website form saved with consent. WhatsApp delivery not confirmed.\nFloor area: ${lead.area||'Not specified'} sq ft\nFound via: ${lead.source||'Not specified'}\nRequirements: ${lead.requirements}`});
  await db().prepare('DELETE FROM os_enquiry_receipts WHERE created < ?').run(new Date(Date.now()-7*86400000).toISOString().slice(0,10));
  return {duplicate:false};
 });
}
export async function convertRecord(id:string){await ready();return transaction(async()=>{
 const r=await get(id);if(!r)throw new Error('Record not found');
 const targets={opening:{kind:'lead',status:'New'},lead:{kind:'customer',status:'Active'},quote:{kind:'order',status:'Pending'}} as const;
 if(r.kind!=='opening'&&r.kind!=='lead'&&r.kind!=='quote')throw new Error('Cannot convert this record');
 const target=targets[r.kind];const rows=await db().prepare('SELECT id,payload,created,updated FROM os_records WHERE kind=?').all<Row>(target.kind);
 const existing=rows.map(unpack).find(v=>v.parent===id);if(existing)return existing.id;
 if(r.kind==='opening'&&r.status!=='Verified')throw new Error('Verify the opening first');
 if(r.kind==='lead'&&r.status!=='Won')throw new Error('Mark the lead won first');
 if(r.kind==='quote'&&r.status!=='Accepted')throw new Error('Accept quotation first');
 const child=await write({...r,id:undefined,...target,parent:id,commissionPaid:false,source:r.kind==='opening'?'Opening intelligence':r.source,due:''});
 if(r.kind!=='lead')await write({...r,status:'Converted'});
 return child;
});}

export async function importCustomers(input:RecordInput[]){await ready();return transaction(async()=>{
 const existing=await db().prepare("SELECT id,payload,created,updated FROM os_records WHERE kind='customer'").all<Row>();
 const identity=(r:{name:string;city?:string;email?:string;phone?:string})=>[r.name.toLowerCase().trim(),(r.city||'').toLowerCase().trim(),(r.email||'').toLowerCase().trim(),(r.phone||'').replace(/\D/g,'')].join('|');
 const known=new Set(existing.map(unpack).map(identity));let inserted=0;
 for(const record of input){if(record.kind!=='customer'||record.id)throw new Error('Invalid customer import');const key=identity(record);if(known.has(key))continue;await write(record);known.add(key);inserted++;}
 return inserted;
});}


export async function getQuotation(id:string){await ready();const record=await get(id);if(!record||record.kind!=='quote')return undefined;const customer=record.parent?await get(record.parent):undefined;return {record,customer};}

export async function importResearch(raw:unknown){const packet=packetSchema.parse(raw);await ready();return transaction(async()=>{
 const previous=await db().prepare('SELECT payload FROM os_agent_runs WHERE id=?').get<{payload:string}>(packet.runId);if(previous)return JSON.parse(previous.payload) as AgentRun;
 const rows=await db().prepare("SELECT id,payload,created,updated FROM os_records WHERE kind IN ('opening','partner')").all<Row>();
 const known=new Set(rows.map(unpack).map(candidateKey));let inserted=0;
 for(const candidate of packet.candidates){const key=candidateKey(candidate);if(known.has(key))continue;await write(toRecord(candidate,packet.researchedAt));known.add(key);inserted++;}
 const run:AgentRun={id:packet.runId,agent:packet.agent,created:new Date().toISOString(),summary:packet.summary,received:packet.candidates.length,inserted,duplicates:packet.candidates.length-inserted,status:'Complete'};
 await db().prepare('INSERT INTO os_agent_runs (id,payload,created) VALUES (?,?,?)').run(run.id,JSON.stringify(run),run.created);return run;
});}
