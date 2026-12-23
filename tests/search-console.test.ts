import assert from 'node:assert/strict';
import {test} from 'node:test';
import {reportDates,searchConsoleReport} from '../lib/os/search-console';

test('report uses two nonoverlapping 28-day windows with a reporting lag',()=>{
 assert.deepEqual(reportDates(new Date('2026-12-22T12:00:00Z')),{startDate:'2026-11-22',endDate:'2026-12-19',previousStart:'2026-10-25',previousEnd:'2026-11-21'});
});
test('Search Console is unconfigured without credentials, and uses read-only query requests when connected',async()=>{
 const keys=['HUME_GSC_CLIENT_ID','HUME_GSC_CLIENT_SECRET','HUME_GSC_REFRESH_TOKEN','HUME_GSC_PROPERTY'];
 const prior=keys.map(k=>process.env[k]);const original=globalThis.fetch;
 try{
  keys.forEach(k=>delete process.env[k]);assert.deepEqual(await searchConsoleReport(),{status:'unconfigured'});
  keys.forEach((k,i)=>process.env[k]=['example-id','example-secret','example-refresh','sc-domain:example.com'][i]);
  let calls=0;
  globalThis.fetch=async (url,init)=>{
   calls++;
   if(String(url).includes('oauth2.googleapis.com'))return Response.json({access_token:'example-access'});
   assert.match(String(url),/sc-domain%3Aexample.com\/searchAnalytics\/query$/);
   assert.equal((init?.headers as Record<string,string>).Authorization,'Bearer example-access');
   const body=JSON.parse(String(init?.body));assert.equal(body.dataState,'final');assert.equal(body.type,'web');
   return Response.json({rows:[{keys:body.dimensions.length?['Example']:[],clicks:10,impressions:200,ctr:.05,position:4.2}]});
  };
  const result=await searchConsoleReport();assert.equal(calls,5);assert.equal(result.status,'ready');if(result.status==='ready'){assert.equal(result.report.totals?.clicks,10);assert.equal(result.report.queries[0].keys[0],'Example');}
  globalThis.fetch=async()=>new Response('',{status:403});assert.deepEqual(await searchConsoleReport(),{status:'unavailable'});
 }finally{globalThis.fetch=original;keys.forEach((k,i)=>{if(prior[i]===undefined)delete process.env[k];else process.env[k]=prior[i];});}
});
