'use client';
import CatalogueCount from '@/components/CatalogueCount';
import {useState} from 'react';
import Link from '@/components/PageProgress';
import {ProductCard} from './Cards';
import {products} from '@/lib/content';
export default function EquipmentCatalog({showControls=true,sortByPrice=false,prices={},cartOnly=false}:{showControls?:boolean;sortByPrice?:boolean;prices?:Record<string,number>;cartOnly?:boolean}){const [filter,setFilter]=useState('All formats');const filtered=products.filter(p=>!showControls||filter==='All formats'||(filter==='Scent machines'?p.slug!=='hume-mini-reed-diffuser-50ml':p.slug==='hume-mini-reed-diffuser-50ml'));if(sortByPrice)filtered.sort((a,b)=>(prices[a.slug]??a.price)-(prices[b.slug]??b.price));return <>{showControls&&<div className="catalog-toolbar"><div className="format-buttons" role="group" aria-label="Filter equipment">{['All formats','Scent machines','Reed diffuser'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><Link className="button outline" href="/selector">Help me choose <span>→</span></Link></div>}<CatalogueCount category="equipment" count={filtered.length} total={products.length} live /><div className="product-grid catalog">{filtered.map(p=><ProductCard key={p.slug} product={p} cartOnly={cartOnly} price={prices[p.slug]} index={products.findIndex(item=>item.slug===p.slug)}/>)}</div></>}



