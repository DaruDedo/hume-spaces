import { catalogPrices } from '@/lib/commerce/catalog-prices';
import FragranceFinder from '@/components/FragranceFinder';
import WhatsAppButton from '@/components/WhatsAppButton';
import {PageIntro} from '@/components/Shell';
import StoreCatalogue from '@/components/StoreCatalogue';
import {metadata} from '@/lib/site';
export const dynamic = 'force-dynamic';
export const generateMetadata=()=>metadata('Fragrance Oils for Scent Machines in India','Compare commercial diffuser oil refills from 50 g to 1 kg, explore fragrance notes and discuss a signature scent for your hotel, gym, office or showroom.','/fragrance-oils');
export default async function Oils() {
  const prices = await catalogPrices();
  return <>
    <PageIntro showEnquiry={false} eyebrow="FRAGRANCE OILS" title="Fragrance oils for scent machines" description="Compare notes and refill prices from 50 g to 1 kg. Ask for a sample and confirm compatibility with your diffuser before choosing a larger pack." />
    <div className="wrap section-bottom">
      <section className="simple-section" aria-labelledby="all-fragrance-oils">
        <h2 id="all-fragrance-oils">All fragrance oils</h2>
        <StoreCatalogue category="oil" />
        <p className="footnote">Check machine compatibility before purchase. Shipping and the tax breakdown appear at checkout.</p>
      </section>
      <section className="simple-section" aria-labelledby="fragrance-diffusers">
        <h2 id="fragrance-diffusers">Diffusers</h2>
        <StoreCatalogue category="equipment" />
      </section>
      <FragranceFinder prices={prices} />
      <section className="simple-section"><h2>Create a private fragrance blend</h2><p>Our perfumers create signature blends for businesses, with private fragrance development experience for gyms, hotels and malls. Bring a new brief or fragrance reference and discuss samples, development scope and supply for your property.</p><WhatsAppButton topic="a private fragrance blend" label="Discuss a custom blend"/></section>
    </div>
  </>;
}
