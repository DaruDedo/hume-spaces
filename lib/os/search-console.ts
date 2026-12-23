import {z} from 'zod';

const rowSchema=z.object({keys:z.array(z.string()).default([]),clicks:z.number(),impressions:z.number(),ctr:z.number(),position:z.number()});
const responseSchema=z.object({rows:z.array(rowSchema).default([])});
type SearchRow=z.infer<typeof rowSchema>;
export type SearchConsoleReport={property:string;startDate:string;endDate:string;totals:SearchRow|null;previous:SearchRow|null;queries:SearchRow[];pages:SearchRow[]};
export type SearchConsoleResult={status:'unconfigured'|'unavailable'}|{status:'ready';report:SearchConsoleReport};

export function reportDates(now=new Date()){
 const date=(offset:number)=>new Date(now.getTime()+offset*86400000).toISOString().slice(0,10);
 return {startDate:date(-30),endDate:date(-3),previousStart:date(-58),previousEnd:date(-31)};
}

export async function searchConsoleReport():Promise<SearchConsoleResult>{
 const {HUME_GSC_CLIENT_ID:client_id,HUME_GSC_CLIENT_SECRET:client_secret,HUME_GSC_REFRESH_TOKEN:refresh_token,HUME_GSC_PROPERTY:property}=process.env;
 if(!client_id||!client_secret||!refresh_token||!property)return {status:'unconfigured'};
 try{
  const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id,client_secret,refresh_token,grant_type:'refresh_token'}),cache:'no-store',signal:AbortSignal.timeout(8000),redirect:'error'});
  if(!tokenResponse.ok)return {status:'unavailable'};
  const token=z.object({access_token:z.string().min(1)}).parse(await tokenResponse.json()).access_token;
  const {startDate,endDate,previousStart,previousEnd}=reportDates();
  const endpoint=`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`;
  async function query(start:string,end:string,dimensions:string[],rowLimit:number){
   const response=await fetch(endpoint,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify({startDate:start,endDate:end,dimensions,rowLimit,type:'web',dataState:'final'}),cache:'no-store',signal:AbortSignal.timeout(10000),redirect:'error'});
   if(!response.ok)throw new Error('Search Console request failed');
   return responseSchema.parse(await response.json()).rows;
  }
  const [totals,previous,queries,pages]=await Promise.all([query(startDate,endDate,[],1),query(previousStart,previousEnd,[],1),query(startDate,endDate,['query'],15),query(startDate,endDate,['page'],15)]);
  return {status:'ready',report:{property,startDate,endDate,totals:totals[0]||null,previous:previous[0]||null,queries,pages}};
 }catch{return {status:'unavailable'};}
}
