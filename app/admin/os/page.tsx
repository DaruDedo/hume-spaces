import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {isAdmin} from '@/lib/commerce/admin';
import {snapshot} from '@/lib/os/store';
import Workspace from './Workspace';
import Preview from './preview/page';
import {aiConfigured} from '@/lib/os/ai';
import './os.css';
import {localAgentInbox} from '@/lib/os/agent-inbox';
export const metadata:Metadata={title:'Business OS',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function Page({searchParams}:{searchParams:Promise<{preview?:string}>}){if(process.env.NODE_ENV==="development"&&(await searchParams).preview==="1")return <Preview/>;if(!await isAdmin())redirect('/admin');const inbox=localAgentInbox();const state=await snapshot();return <Workspace initial={state} aiEnabled={aiConfigured()} pending={inbox.pending} researchRecords={inbox.latest?.candidates.map(({name,kind,city,url,evidence})=>({name,kind,city,url,evidence}))||state.records.filter(r=>r.source==='Codex research'&&(r.kind==='opening'||r.kind==='partner')).slice(0,20).map(r=>({name:r.name,kind:r.kind as 'opening'|'partner',city:r.city,url:r.url,evidence:r.evidence}))}/>;}



