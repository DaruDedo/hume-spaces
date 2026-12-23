import { z } from 'zod';

export const kinds = ['opening','partner','lead','customer','refill','quote','order','task'] as const;
export type Kind = typeof kinds[number];
export const labels: Record<Kind,string> = {opening:'Opening',partner:'Partner',lead:'Lead',customer:'Customer',refill:'Refill',quote:'Quotation',order:'Order',task:'Task'};
export const stages: Record<Kind,readonly string[]> = {
 opening:['Discovered','Researching','Verified','Converted','Archived'], partner:['Discovered','Qualified','Contacted','Interested','Onboarded','Active','Inactive'],
 lead:['New','Researching','Contacted','Qualified','Sample requested','Quotation sent','Negotiation','Payment pending','Won','Lost','Nurture'],
 customer:['Active','Inactive'], refill:['Monitoring','Due','Ordered','Closed'], quote:['Draft','Sent','Accepted','Declined','Converted'], order:['Pending','Collected','Cancelled'], task:['Open','Done']
};
export const industries = ['Hotels','Cafés & restaurants','Clinics','Gyms','Salons & spas','Retail & showrooms','Offices','Real estate','Other'];
export const partnerTypes = ['Interior designers','Architects','HVAC contractors','Hotel amenity suppliers','Housekeeping suppliers','Gym equipment dealers','Salon equipment dealers','Restaurant consultants','Facility management','Commercial real estate','Signage & furniture','Other'];
const str = (max=300) => z.string().trim().max(max).default('');
const date = str(10).refine(v=>!v || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v),'Invalid date');
const money = z.number().finite().min(0).max(1e9).default(0);
export const recordSchema = z.object({
 id:z.string().uuid().optional(), kind:z.enum(kinds), name:z.string().trim().min(2).max(200), status:z.string().max(50),
 category:str(120), city:str(100), contact:str(150), phone:str(50), email:str(254), source:str(150), url:str(2000).refine(v=>!v || /^https?:\/\//i.test(v) && URL.canParse(v),'Enter an HTTP(S) source URL'),
 evidence:str(3000), notes:str(5000), proposal:str(5000), outreachDraft:str(1500), sourceDate:date, website:str(2000).refine(v=>!v || /^https:\/\//i.test(v) && URL.canParse(v),"Enter an HTTPS website"), due:date, eventDate:date, parent:str(36), partnerId:str(36),
 amount:money, cost:money, expenses:money, commissionRate:z.number().finite().min(0).max(100).default(0), commissionPaid:z.boolean().default(false),
 quantity:money, dailyUsage:money, machine:str(150), fragrance:str(150), branches:z.number().int().min(0).max(10000).default(0)
}).superRefine((v,ctx)=>{
 if (!stages[v.kind].includes(v.status)) ctx.addIssue({code:'custom',path:['status'],message:'Invalid stage'});
 if (v.kind==='opening' && ['Verified','Converted'].includes(v.status) && (!v.url || !v.evidence)) ctx.addIssue({code:'custom',path:['evidence'],message:'Verified openings require a source and evidence'});
 if (v.commissionPaid && (v.kind!=='order' || v.status!=='Collected' || !v.partnerId)) ctx.addIssue({code:'custom',path:['commissionPaid'],message:'Only collected partner orders can have paid commission'});
});
export type RecordInput = z.input<typeof recordSchema>;
export type OsRecord = Omit<z.output<typeof recordSchema>,'id'> & {id:string; created:string; updated:string};
export type Activity = {id:string; recordId:string; detail:string; created:string};
export function todayIndia(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
export function addDays(date:string,days:number){const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);}
export function depletion(r:Pick<OsRecord,'eventDate'|'quantity'|'dailyUsage'>){return r.eventDate && r.dailyUsage>0 && r.quantity>0 ? addDays(r.eventDate,Math.ceil(r.quantity/r.dailyUsage)) : '';}
export function dueDate(r:OsRecord){return r.due || (r.kind==='refill' && depletion(r) ? addDays(depletion(r),-7) : '');}
export function economics(r:Pick<OsRecord,'amount'|'cost'|'expenses'|'commissionRate'|'partnerId'>){const gross=r.amount-r.cost;const commission=r.partnerId?Math.round(Math.max(0,gross)*r.commissionRate)/100:0;const contribution=gross-r.expenses-commission;return {gross,commission,contribution,margin:r.amount?contribution/r.amount*100:0};}
export function score(r:Pick<OsRecord,'kind'|'category'|'city'|'url'|'evidence'|'phone'|'email'|'branches'|'eventDate'|'status'>, today=todayIndia()){
 let s=0; if(r.category && r.category!=='Other')s+=20; if(/pune|mumbai|delhi|noida|gurugram|gurgaon|ncr/i.test(r.city))s+=10;
 if(r.url)s+=10; if(r.evidence)s+=15; if(r.phone||r.email)s+=10; if(r.branches>1)s+=10;
 if(r.kind==='opening' && r.eventDate && r.eventDate>=today && r.eventDate<=addDays(today,60))s+=25;
 if(r.kind==='partner' && ['Qualified','Contacted','Interested','Onboarded','Active'].includes(r.status))s+=25;
 return Math.min(100,s);
}
export function draft(r:OsRecord){return r.kind==='partner' ? `Hi ${r.contact||r.name}, I'm Athens from HUME Spaces. We provide commercial scenting equipment and fragrances. I'd love to explore a referral partnership for your ${r.category||'commercial'} projects. We handle product selection, fulfilment and refills. Would you be open to a short conversation about an upcoming project?` : `Hi ${r.contact||r.name}, I'm Athens from HUME Spaces. We help businesses choose commercial fragrance systems and compatible oils.${r.kind==='opening' ? ' I came across your business announcement and wanted to ask about your upcoming location.' : ''} Could we discuss your space and prepare a fragrance sample and running-cost estimate?`;}
export const currency=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export function blank(kind:Kind):RecordInput{return {kind,name:'',status:stages[kind][0]};}


