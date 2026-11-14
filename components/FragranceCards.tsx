'use client';
import CatalogueCount from '@/components/CatalogueCount';
import CommerceCardActions from './CommerceCardActions';
import CatalogueCard from './CatalogueCard';
import { oilPackPrice } from '@/lib/commerce/oil-sizes';
import {fragranceSlug,fragranceVisual} from '@/lib/fragrances';
import {scents} from '@/lib/content';

export default function FragranceCards({limit}:{limit?:number}){const displayedScents = scents.slice(0, limit); return <><div className="simple-home fragrance-catalog-wrap"><CatalogueCount category="oil" count={displayedScents.length} total={scents.length} /><div className="product-grid catalog fragrance-catalog" aria-label="Fragrance collection">{displayedScents.map(s=>{const visual=fragranceVisual(s.id);const href='/fragrance-oils/'+fragranceSlug(s.id);return <CatalogueCard key={s.id} fragrance name={s.name} href={href} image={'/images/spaces/'+visual.image} detail={s.notes} footer={<CommerceCardActions sku={'oil-'+fragranceSlug(s.id)} name={s.name} oilStartingPrice={oilPackPrice(s.price * 1000, 50)} />}/>;})}</div></div></>}


