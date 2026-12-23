import {notFound,redirect} from 'next/navigation';
import {isAdmin} from '@/lib/commerce/admin';
import {getQuotation} from '@/lib/os/store';
import {currency} from '@/lib/os/model';
import PrintButton from './PrintButton';
import './print.css';
export const dynamic='force-dynamic';
export default async function Quotation({params}:{params:Promise<{id:string}>}){
 if(!await isAdmin())redirect('/admin');const {id}=await params;const result=await getQuotation(id);if(!result)notFound();const {record,customer}=result;
 return <div className="os-print"><div className="os-print-actions"><a href="/admin/os">← Business OS</a><PrintButton/></div><article><header><div><b>HUME SPACES</b><p>Commercial fragrance solutions</p></div><div><h1>Quotation</h1><p>Ref. {record.id.slice(0,8).toUpperCase()}</p><p>{record.created.slice(0,10)}</p></div></header><section><h2>{record.name}</h2>{customer&&<p>Prepared for {customer.name}{customer.city?' · '+customer.city:''}</p>}</section><section><h3>Scope of supply</h3><p className="os-print-scope">{record.proposal||'Scope of supply is subject to written confirmation.'}</p></section><div className="os-print-total"><span>Subtotal excluding applicable taxes</span><strong>{currency(record.amount)}</strong></div><p className="os-print-note">Final configuration, taxes, delivery and commercial terms are subject to confirmation.</p><div className="os-print-sign"><b>HUME Spaces</b><span>humespaces.in</span></div></article></div>
}
