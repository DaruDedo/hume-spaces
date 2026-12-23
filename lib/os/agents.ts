import {z} from 'zod';
import {todayIndia,type OsRecord,type RecordInput,dueDate} from './model';
const url=z.string().trim().max(2000).url().refine(v=>/^https:\/\//i.test(v),'HTTPS source URL required');
const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v,'Invalid date');
export const candidateSchema=z.object({kind:z.enum(['opening','partner']),name:z.string().trim().min(2).max(200),city:z.string().trim().min(2).max(100),category:z.string().trim().min(2).max(120),url,evidence:z.string().trim().min(15).max(2800),sourceDate:date.optional(),eventDate:date.optional(),website:url.optional(),phone:z.string().trim().max(50).optional(),email:z.string().trim().email().max(254).optional(),notes:z.string().trim().max(1500).optional(),outreach:z.string().trim().max(1500).optional()});
export const packetSchema=z.object({runId:z.string().uuid(),agent:z.enum(['opening-discovery','partner-discovery','daily-growth']),researchedAt:z.string().datetime(),summary:z.string().trim().max(1000),candidates:z.array(candidateSchema).max(50)});
export type Candidate=z.infer<typeof candidateSchema>;
export type Packet=z.infer<typeof packetSchema>;
export const RESEARCH_PACKET_LIMIT=350000;
export function parseResearchPacket(raw:string):Packet {
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>RESEARCH_PACKET_LIMIT)throw new Error('Research packet exceeds 350 KB.');
 let value:unknown;
 try{value=JSON.parse(raw.replace(/^\uFEFF/,''));}catch{throw new Error('Research packet is not valid JSON.');}
 const parsed=packetSchema.safeParse(value);
 if(!parsed.success){const issue=parsed.error.issues[0];throw new Error(`Invalid research packet at ${issue.path.join('.')||'root'}: ${issue.message}`);}
 return parsed.data;
}
export type AgentRun={id:string;agent:Packet['agent'];created:string;summary:string;received:number;inserted:number;duplicates:number;status:'Complete'|'Demo'};
export const agentDefinitions=[{id:'opening-discovery',name:'Opening discovery',detail:'Search recent opening, renovation and expansion announcements.'},{id:'partner-discovery',name:'Partner discovery',detail:'Find commercial interior design, hospitality and HVAC partners.'},{id:'daily-growth',name:'Growth briefing',detail:'Prioritise follow-ups, refill dates and outreach drafts.'}] as const;
export const targetCities=['Mumbai','Pune','Delhi NCR','Kanpur','Lucknow'];
export function canonical(value:string){return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
export function candidateKey(r:Pick<OsRecord,'kind'|'name'|'city'>){return [r.kind,canonical(r.name),canonical(r.city)].join('|');}
export function toRecord(c:Candidate,at:string):RecordInput{return {kind:c.kind,name:c.name,city:c.city,category:c.category,status:'Discovered',source:'Codex research',url:c.url,sourceDate:c.sourceDate||'',evidence:c.evidence,website:c.website||'',phone:c.phone||'',email:c.email||'',notes:c.notes||'',outreachDraft:c.outreach||'',eventDate:c.eventDate||'',due:todayIndia(new Date(at))};}
export function dailyBrief(records:OsRecord[],today=todayIndia()){
 const closed=['Archived','Converted','Lost','Won','Inactive','Closed','Ordered','Declined','Collected','Cancelled','Done'];
 const pending=records.filter(r=>!closed.includes(r.status));
 return {review:pending.filter(r=>['opening','partner'].includes(r.kind)&&r.status==='Discovered').length,
 due:pending.filter(r=>dueDate(r)&&dueDate(r)<=today).length,
 refill:pending.filter(r=>r.kind==='refill'&&dueDate(r)&&dueDate(r)<=today).length,
 quotes:pending.filter(r=>r.kind==='quote'&&['Sent','Accepted'].includes(r.status)).length,
 draft:pending.filter(r=>r.outreachDraft).length};
}

