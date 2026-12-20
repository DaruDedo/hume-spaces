import { oilProductGroup } from '@/lib/product-search';
import StoreCatalogue from '@/components/StoreCatalogue';
import CustomerReviews from '@/components/CustomerReviews';
import OilPurchase from '@/components/OilPurchase';
import { catalogueItem, oilSizes, deliveryEstimate } from '@/lib/commerce/catalogue';
import { commerceStorageConfigured } from '@/lib/commerce/database';
export const dynamic = 'force-dynamic';
import OilUsageEstimator from '@/components/OilUsageEstimator';
import FragranceGallery from '@/components/FragranceGallery';
import Link from '@/components/PageProgress';
import {notFound} from 'next/navigation';
import {scents} from '@/lib/content';
import {fragranceSamplesAnswer} from '@/lib/brand';
import {fragranceSlug,fragranceVisual,fragranceEnquiry,fragranceImages} from '@/lib/fragrances';
import {metadata,siteOrigin} from '@/lib/site';
import {JsonLd,breadcrumbData} from '@/components/StructuredData';
import WhatsAppButton from '@/components/WhatsAppButton';
export function generateStaticParams(){return scents.map(s=>({slug:fragranceSlug(s.id)}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=scents.find(s=>fragranceSlug(s.id)===slug);if(!s)return {};return metadata(s.name+' Fragrance Oil',s.name+': '+s.notes+'. Choose from five pack weights.','/fragrance-oils/'+slug);}
export default async function Fragrance({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{pack?:string|string[]}>}){const {slug}=await params;const s=scents.find(s=>fragranceSlug(s.id)===slug);if(!s)notFound();const sku='oil-'+slug;const listing=await catalogueItem(sku);if(listing?.archived)notFound();const packs=commerceStorageConfigured()?(await oilSizes(sku)).filter(pack=>!pack.archived):[];const visual=fragranceVisual(s.id);const pending=false;const path='/fragrance-oils/'+slug;
const {pack}=await searchParams;
const initialGrams=typeof pack==='string' && packs.some(p=>String(p.grams)===pack) ? pack : undefined;
const origin=siteOrigin();
const schema=origin && listing ? oilProductGroup(origin+path,sku,listing.name.replace(/ · 100 mL$/, ''),listing.description||s.notes,new URL(listing.image,origin).href,packs) : undefined;
return <section className="wrap fragrance-detail-page"><nav className="product-back" aria-label="Breadcrumb"><Link href="/fragrance-oils">← All fragrances</Link><span>HUME SPACES / FRAGRANCES</span></nav><div className="fragrance-detail-layout"><FragranceGallery name={listing?.name??s.name} images={listing?[{image:listing.image.replace(/^\/images\/spaces\//,''),label:'Product image'},...fragranceImages(s.id).slice(1)]:fragranceImages(s.id)}/><div className="fragrance-detail-copy"><p className="eyebrow">HUME SPACES · FRAGRANCE COLLECTION</p><h1>{listing?.name.replace(/ · 100 mL$/, '')??s.name}</h1><p className="fragrance-detail-mood">{pending?'Discover a new signature for your space.':s.mood+'.'}</p><OilPurchase key={sku+'-'+(initialGrams??'')} packs={packs} initialGrams={initialGrams}/><p>{deliveryEstimate}</p><dl className="fragrance-facts"><div><dt>Pack size</dt><dd>50 g, 100 g, 250 g, 500 g, 1 kg</dd></div><div><dt>Concentration</dt><dd>{s.concentration}</dd></div><div><dt>Fragrance family</dt><dd>{pending?'Details coming soon':s.family}</dd></div><div><dt>Notes</dt><dd>{listing?.description??s.notes}</dd></div>{visual.idealFor&&<div><dt>Suggested spaces</dt><dd>{visual.idealFor}</dd></div>}</dl><p className="fragrance-order-note">Fragrance samples are available. Use an oil approved for your scent machine.</p><details className="simple-disclosure"><summary>About this fragrance</summary><p>{pending?'The name is part of our fragrance collection. Its blend, notes and application details will be added once selected.':s.name+' belongs to the '+s.family.toLowerCase()+' fragrance family. '+s.notes+'. Try a sample to see how it feels in your space.'}</p></details><details className="simple-disclosure"><summary>Are fragrance samples available?</summary><p>{fragranceSamplesAnswer}</p></details><details className="simple-disclosure"><summary>Ordering & compatibility</summary><p>Choose from five pack weights, from 50 g to 1 kg. Use the oil approved for your scent machine. Reed diffusers use a separate formulation.</p></details></div></div><OilUsageEstimator/><section className="simple-section"><h2>Make it your signature</h2><p>Looking for a private blend? Our perfumers can work with your brand brief and fragrance references.</p><Link className="text-link dark" href="/consultation">Discuss your space →</Link></section><CustomerReviews product={{sku,name:listing?.name.replace(/ · 100 mL$/, '')??s.name}}/><StoreCatalogue category="equipment" recommendations/><JsonLd data={breadcrumbData([{name:'Home',path:'/'},{name:'Fragrance oils',path:'/fragrance-oils'},{name:s.name,path}])}/>{schema&&<JsonLd data={schema}/>}</section>;}
