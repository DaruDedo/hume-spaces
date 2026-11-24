import { hotelGuideRedirects } from './hotel-guide-migration';
import {buyerGuides} from './buyer-guides';
const rootSlugs=new Set(buyerGuides.map(g=>g.slug));
export function guidePath(slug:string){slug = hotelGuideRedirects[slug] ?? slug;return rootSlugs.has(slug)?`/${slug}`:`/guides/${slug}`;}
