import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import Workspace from '../Workspace';
import {addDays,todayIndia,recordSchema,type RecordInput,type OsRecord} from '@/lib/os/model';
import '../os.css';
import {localAgentInbox} from '@/lib/os/agent-inbox';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Business OS preview',robots:{index:false,follow:false}};
export default function Preview(){
 if(process.env.NODE_ENV!=='development')notFound();
 const today=todayIndia(),now=new Date().toISOString();
 const uid=(n:number)=>`00000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
 const inputs:RecordInput[]=[
 {id:uid(1),kind:'partner',name:'Demo Interior Studio',category:'Interior designers',city:'Mumbai',status:'Active',source:'Example referral partner',notes:'Discuss commercial lobby projects',due:today,branches:3},
 {id:uid(2),kind:'partner',name:'Demo Hospitality Supplies',category:'Hotel amenity suppliers',city:'Pune',status:'Interested',due:addDays(today,2)},
 {id:uid(3),kind:'partner',name:'Demo HVAC Solutions',category:'HVAC contractors',city:'Delhi NCR',status:'Qualified',branches:2},
 {id:uid(4),kind:'opening',name:'Demo Boutique Hotel',category:'Hotels',city:'Pune',status:'Verified',eventDate:addDays(today,21),due:today,url:'https://example.com/',evidence:'Fictional opening announcement for preview only'},
 {id:uid(5),kind:'opening',name:'Demo Fitness Studio',category:'Gyms',city:'Gurugram',status:'Researching',eventDate:addDays(today,12)},
 {id:uid(6),kind:'opening',name:'Demo Café & Lounge',category:'Cafés & restaurants',city:'Mumbai',status:'Discovered',eventDate:addDays(today,35)},
 {id:uid(7),kind:'lead',name:'Demo Premium Showroom',category:'Retail & showrooms',city:'Mumbai',status:'Quotation sent',amount:48000,due:today,source:'Partner referral',partnerId:uid(1)},
 {id:uid(8),kind:'lead',name:'Demo Wellness Clinic',category:'Clinics',city:'Pune',status:'Qualified',amount:12500,due:addDays(today,1)},
 {id:uid(9),kind:'lead',name:'Demo Hotel Group',category:'Hotels',city:'Delhi NCR',status:'Negotiation',amount:92000},
 {id:uid(10),kind:'lead',name:'Demo Fitness Club',category:'Gyms',city:'Noida',status:'New',amount:17500},
 {id:uid(11),kind:'customer',name:'Demo Lobby Hotel',category:'Hotels',city:'Pune',status:'Active',branches:2},
 {id:uid(12),kind:'refill',name:'Demo Lobby Hotel – reception',status:'Monitoring',parent:uid(11),machine:'400ml commercial diffuser',fragrance:'White Tea',quantity:500,dailyUsage:20,eventDate:addDays(today,-20)},
 {id:uid(13),kind:'quote',name:'Demo Premium Showroom package',status:'Sent',parent:uid(7),partnerId:uid(1),amount:48000,cost:28500,expenses:1500,commissionRate:20,proposal:'Four diffuser systems and fragrance supply. Illustrative quote only.',due:today},
 {id:uid(14),kind:'order',name:'Demo Lobby supply',status:'Collected',parent:uid(11),amount:28500,cost:18000,expenses:1200,commissionRate:20,partnerId:uid(1),eventDate:today},
 {id:uid(15),kind:'order',name:'Demo Clinic fragrance supply',status:'Collected',amount:22000,cost:13600,expenses:500,eventDate:today},
 {id:uid(16),kind:'task',name:'Follow up on showroom quote',status:'Open',parent:uid(7),due:today,notes:'Ask about preferred fragrance and installation timeline.'}
 ];
 const records:OsRecord[]=inputs.map((input)=>({...recordSchema.parse(input),id:input.id!,created:now,updated:now}));
 const inbox=localAgentInbox();return <Workspace pending={inbox.pending} researchRecords={inbox.latest?.candidates.map(({name,kind,city,url,evidence})=>({name,kind,city,url,evidence}))||[]} initial={{records,activity:[{id:uid(30),recordId:uid(14),detail:'Demo order marked collected',created:now}]}} aiEnabled={false} preview/>;
}

