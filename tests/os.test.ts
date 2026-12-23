import assert from 'node:assert/strict';
import {test,after} from 'node:test';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {closeCommerceStorage} from '../lib/commerce/database';
import {saveRecord,convertRecord,snapshot} from '../lib/os/store';
import {economics,depletion,dueDate,recordSchema,score,todayIndia} from '../lib/os/model';
import {parseNews} from '../lib/os/discovery';
const dir=mkdtempSync(join(tmpdir(),'hume-os-'));
process.env.COMMERCE_DB_PATH=join(dir,'test.sqlite');process.env.COMMERCE_PAYMENT_MODE='mock';
after(async()=>{await closeCommerceStorage();rmSync(dir,{recursive:true,force:true})});
test('IST dates, refill forecast and contribution',()=>{
 assert.equal(todayIndia(new Date('2026-12-21T20:00:00Z')),'2026-12-22');
 assert.equal(depletion({eventDate:'2026-12-22',quantity:500,dailyUsage:20}),'2027-01-16');
 assert.deepEqual(economics({amount:5000,cost:3400,expenses:100,commissionRate:20,partnerId:'partner'}),{gross:1600,commission:320,contribution:1180,margin:23.599999999999998});
 assert.equal(economics({amount:4000,cost:4500,expenses:100,commissionRate:20,partnerId:'partner'}).commission,0);
});
test('opening verification, scoring and news parsing',()=>{
 assert.equal(recordSchema.safeParse({kind:'opening',name:'Example hotel',status:'Verified'}).success,false);
 assert.equal(recordSchema.safeParse({kind:'opening',name:'Example hotel',status:'Discovered',url:'javascript:alert(1)'}).success,false);
 const data=recordSchema.parse({kind:'opening',name:'Example hotel',status:'Verified',url:'https://example.com/opening',evidence:'Opening announcement',category:'Hotels',city:'Pune',phone:'9999999999',branches:2,eventDate:'2027-01-15'});
 assert.equal(score(data,'2026-12-22'),100);
 assert.equal(parseNews('<rss><item><title>Hotel &amp; Spa</title><link>https://example.com</link><pubDate>Tue</pubDate><source url="https://example.com">News</source></item></rss>')[0].title,'Hotel & Spa');
});
test('persist partner and opening, convert verified prospect, quote and order, forecast refill',async()=>{
 const partner=await saveRecord({kind:'partner',name:'Example Design',status:'Active'});
 const opening=await saveRecord({kind:'opening',name:'Example Hotel',status:'Verified',category:'Hotels',city:'Pune',url:'https://example.com',evidence:'Opening announcement'});
 const lead=await convertRecord(opening);
 let state=await snapshot();assert.equal(state.records.find(r=>r.id===opening)?.status,'Converted');assert.equal(state.records.find(r=>r.id===lead)?.parent,opening);
 const leadRecord=state.records.find(r=>r.id===lead)!;await saveRecord({...leadRecord,status:'Won',partnerId:partner});
 const customer=await convertRecord(lead);assert.equal(await convertRecord(lead),customer);
 const quote=await saveRecord({kind:'quote',name:'Hotel supply',status:'Accepted',parent:customer,partnerId:partner,amount:5000,cost:3400,expenses:100,commissionRate:20});
 const order=await convertRecord(quote);state=await snapshot();const ord=state.records.find(r=>r.id===order)!;
 await saveRecord({...ord,status:'Collected',commissionPaid:true,eventDate:'2026-12-22'});
 await assert.rejects(()=>saveRecord({...ord,status:'Collected',commissionPaid:true,amount:10000}),/Settled/);
 const refill=await saveRecord({kind:'refill',name:'Hotel lobby',status:'Monitoring',parent:customer,eventDate:'2026-12-22',quantity:500,dailyUsage:20});
 state=await snapshot();assert.equal(dueDate(state.records.find(r=>r.id===refill)!),'2027-01-09');assert.ok(state.activity.length>=8);
});

test('CSV import supports quoted names, validates rows and skips exact duplicates',async()=>{
 const {customerImport}=await import('../lib/os/import');const {importCustomers}=await import('../lib/os/store');
 const records=customerImport('name,city,category,notes\n"Cafe, One",Pune,Cafés & restaurants,"Customer said ""yes"""');
 assert.equal(records[0].name,'Cafe, One');assert.equal(records[0].notes,'Customer said "yes"');
 assert.equal(await importCustomers(records),1);assert.equal(await importCustomers(records),0);
 assert.throws(()=>customerImport('city\nPune'),/name column/);
});

test('Codex research import deduplicates by identity, preserves reviewed records and logs each run',async()=>{
 const {importResearch}=await import('../lib/os/store'); const {packetSchema,dailyBrief}=await import('../lib/os/agents');const {randomUUID}=await import('node:crypto');
 const candidate={kind:'partner' as const,name:'Studio Example',city:'Pune',category:'Interior designers',url:'https://example.com/portfolio',evidence:'Public commercial project portfolio',outreach:'A reviewable introduction.'};
 const packet={runId:randomUUID(),agent:'partner-discovery' as const,researchedAt:new Date().toISOString(),summary:'Research test',candidates:[candidate,candidate]};
 assert.equal(packetSchema.safeParse({...packet,candidates:[{...candidate,url:'http://example.com'}]}).success,false);
 const a=await importResearch(packet);assert.equal(a.inserted,1);assert.equal(a.duplicates,1);assert.deepEqual(await importResearch(packet),a);
 let state=await snapshot();const partner=state.records.find(r=>r.name===candidate.name)!;assert.equal(partner.status,'Discovered');assert.equal(partner.outreachDraft,candidate.outreach);await saveRecord({...partner,status:'Active'});
 const b=await importResearch({...packet,runId:randomUUID()});assert.equal(b.inserted,0);state=await snapshot();assert.equal(state.records.find(r=>r.id===partner.id)?.status,'Active');assert.ok(state.runs.some(r=>r.id===a.id));assert.ok(dailyBrief(state.records).due>=0);
});

test('research packet text parser accepts UTF-8 BOM, rejects invalid data and bounds input bytes',async()=>{
 const {parseResearchPacket,RESEARCH_PACKET_LIMIT}=await import('../lib/os/agents');
 const {randomUUID}=await import('node:crypto');
 const packet={runId:randomUUID(),agent:'daily-growth',researchedAt:new Date().toISOString(),summary:'Test batch',candidates:[]};
 assert.deepEqual(parseResearchPacket('\uFEFF'+JSON.stringify(packet)),packet);
 assert.throws(()=>parseResearchPacket('{broken'),/not valid JSON/);
 assert.throws(()=>parseResearchPacket(JSON.stringify({...packet,runId:'invalid'})),/runId/);
 assert.throws(()=>parseResearchPacket('é'.repeat(RESEARCH_PACKET_LIMIT/2+1)),/350 KB/);
});

test('consented website consultation is saved once as a new lead, without marking WhatsApp sent',async()=>{
 const {POST}=await import('../app/api/os-enquiries/route');
 const valid={name:'Example Contact',business:'Example consultation',email:'example@example.com',phone:'+91 9876543210',city:'Kanpur',industry:'hotels',area:'1500',requirements:'Scenting for a reception and lobby.',consent:true,crmConsent:true,website:'',source:'Google Search'};
 const request=(body:unknown,origin='http://localhost')=>new Request('http://localhost/api/os-enquiries',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
 const before=process.env.HUME_OS_CAPTURE_ENQUIRIES;
 try{
  delete process.env.HUME_OS_CAPTURE_ENQUIRIES;assert.equal((await POST(request(valid))).status,503);
  process.env.HUME_OS_CAPTURE_ENQUIRIES='true';
  assert.equal((await POST(request(valid,'https://elsewhere.example'))).status,403);
  assert.equal((await POST(request({...valid,crmConsent:false}))).status,422);
  assert.equal((await POST(request({...valid,website:'spam'}))).status,422);
  assert.equal((await POST(request(valid))).status,202);
  assert.equal((await POST(request(valid))).status,202);
  const records=(await snapshot()).records.filter(r=>r.name===valid.business);
  assert.equal(records.length,1);assert.equal(records[0].kind,'lead');assert.equal(records[0].status,'New');assert.equal(records[0].source,'Website consultation');assert.match(records[0].notes,/WhatsApp delivery not confirmed/);
 }finally{if(before===undefined)delete process.env.HUME_OS_CAPTURE_ENQUIRIES;else process.env.HUME_OS_CAPTURE_ENQUIRIES=before;}
});
