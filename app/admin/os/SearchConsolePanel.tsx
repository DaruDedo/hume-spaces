'use client';
import {useState,useTransition} from 'react';
import {loadSearchConsole} from './actions';
import type {SearchConsoleResult} from '@/lib/os/search-console';

const number=(value:number)=>new Intl.NumberFormat('en-IN').format(value);
const delta=(current:number,previous:number|undefined)=>previous===undefined||previous===0?'Prior period unavailable':`${((current-previous)/previous*100).toFixed(1)}% vs previous 28 days`;
export default function SearchConsolePanel({preview}:{preview:boolean}){
 const [result,setResult]=useState<SearchConsoleResult|null>(null),[busy,start]=useTransition();
 const report=result?.status==='ready'?result.report:null;
 return <>
  <article className="os-card"><div className="os-card-head"><h2>Google Search Console</h2><span className="os-tag">Read-only</span></div>
   <p>Review organic search performance for the latest 28 completed reporting days, with the preceding period as a benchmark.</p>
   <button className="os-btn" disabled={preview||busy} onClick={()=>start(async()=>{try{setResult(await loadSearchConsole());}catch{setResult({status:'unavailable'});}})}>{busy?'Loading...':'Refresh search performance'}</button>
   {preview&&<p className="os-note">Live reports are available in the signed-in workspace only.</p>}
   {result?.status==='unconfigured'&&<p role="status" className="os-note">Search Console is not connected. Configure the property and read-only OAuth credentials on the server.</p>}
   {result?.status==='unavailable'&&<p role="status" className="os-note">Could not load Search Console. Check the property permission, credentials and connectivity.</p>}
   {report&&<p className="os-note">{report.property} · {report.startDate} to {report.endDate} · Web search, final data</p>}
  </article>
  {report&&(!report.totals?<article className="os-card">No aggregate data returned for this reporting window.</article>:<div className="os-metrics">
   <div className="os-metric"><span>Clicks</span><strong>{number(report.totals.clicks)}</strong><small>{delta(report.totals.clicks,report.previous?.clicks)}</small></div>
   <div className="os-metric"><span>Impressions</span><strong>{number(report.totals.impressions)}</strong><small>{delta(report.totals.impressions,report.previous?.impressions)}</small></div>
   <div className="os-metric"><span>Average CTR</span><strong>{(report.totals.ctr*100).toFixed(2)}%</strong><small>Search clicks / impressions</small></div>
   <div className="os-metric"><span>Average position</span><strong>{report.totals.position.toFixed(1)}</strong><small>Lower position is better</small></div>
  </div>)}
  {report&&<div className="os-grid">{([{title:'Top search queries',rows:report.queries},{title:'Top landing pages',rows:report.pages}]).map(group=><article className="os-card" key={group.title}><h2>{group.title}</h2>{group.rows.length?<div className="os-table-scroll"><table><thead><tr><th>{group.title==='Top search queries'?'Query':'Page'}</th><th>Clicks</th><th>Impressions</th><th>CTR</th><th>Position</th></tr></thead><tbody>{group.rows.map((row,i)=><tr key={i}><td style={{overflowWrap:'anywhere',maxWidth:250}}>{row.keys[0]}</td><td>{number(row.clicks)}</td><td>{number(row.impressions)}</td><td>{(row.ctr*100).toFixed(1)}%</td><td>{row.position.toFixed(1)}</td></tr>)}</tbody></table></div>:<p className="os-note">No rows returned.</p>}<p className="os-note">Top 15 rows; not a complete export.</p></article>)}</div>}
 </>;
}
