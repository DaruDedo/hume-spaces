import { NextResponse } from 'next/server';
import { crmEnquirySchema } from '@/lib/lead';
import { siteOrigin } from '@/lib/site';
import { captureEnquiry } from '@/lib/os/store';

const reply=(accepted:boolean,status:number)=>NextResponse.json({accepted},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 const origin=request.headers.get('origin');
 const url=new URL(request.url);
 const publicOrigin=url.protocol+'//'+(request.headers.get('host')||url.host);
 if(!origin||(origin!==publicOrigin&&origin!==siteOrigin())||request.headers.get('sec-fetch-site')==='cross-site')return reply(false,403);
 if(process.env.HUME_OS_CAPTURE_ENQUIRIES!=='true')return reply(false,503);
 if(!request.headers.get('content-type')?.includes('application/json'))return reply(false,415);
 try{
  const text=await request.text();
  if(new TextEncoder().encode(text).length>16000)return reply(false,413);
  const parsed=crmEnquirySchema.safeParse(JSON.parse(text));
  if(!parsed.success)return reply(false,422);
  try{await captureEnquiry(parsed.data);return reply(true,202);}catch{return reply(false,503);}
 }catch{return reply(false,400);}
}
