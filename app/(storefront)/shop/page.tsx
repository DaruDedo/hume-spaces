import StoreCatalogue from '@/components/StoreCatalogue';
import {PageIntro} from '@/components/Shell';

import {metadata} from '@/lib/site';
export const dynamic = 'force-dynamic';
export const generateMetadata=()=>metadata('Shop','Browse scent machines and reed diffusers. Request prices and availability.','/shop');
export default function Shop() {
  return <>
    <PageIntro eyebrow="SHOP" title="Shop diffusers and fragrance oils" description="Browse the products below. Shop eligible products online or ask us about a custom setup." />
    <div className="wrap section-bottom">
      <section className="simple-section" aria-labelledby="shop-diffusers">
        <h2 id="shop-diffusers">Diffusers</h2>
        <StoreCatalogue category="equipment" />
        <p className="footnote">Specifications are indicative. Suitability depends on your layout and airflow.</p>
      </section>
      <section className="simple-section" aria-labelledby="shop-fragrance-oils">
        <h2 id="shop-fragrance-oils">Fragrance oils</h2>
        <StoreCatalogue category="oil" />
      </section>
    </div>
  </>;
}
