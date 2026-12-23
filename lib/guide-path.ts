import { guideRedirects } from './guide-redirects';
import {buyerGuides} from './buyer-guides';
const rootSlugs=new Set(buyerGuides.map(g=>g.slug));
export function guidePath(slug:string){slug = guideRedirects[slug] ?? slug;return rootSlugs.has(slug)?`/${slug}`:`/guides/${slug}`;}
