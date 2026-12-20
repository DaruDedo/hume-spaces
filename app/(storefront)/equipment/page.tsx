import Link from '@/components/PageProgress';
import StoreCatalogue from '@/components/StoreCatalogue';
import {PageIntro} from '@/components/Shell';

import {metadata} from '@/lib/site';
export const dynamic = 'force-dynamic';
export const generateMetadata=()=>metadata('Commercial Scent Machines & Aroma Diffusers in India','Compare 400 ml and 800 ml commercial diffusers, tower machines and HVAC scenting for hotels, offices and retail spaces. Check prices and refill options.','/equipment');
export default async function Equipment(){return <><PageIntro eyebrow="PRODUCTS" title="Commercial scent machines and aroma diffusers" description="Compare prices and formats for your space. Order available machines online or ask for a quotation in your city."/><section className="wrap section-bottom"><StoreCatalogue category="equipment"/><p className="footnote">Reference specifications need confirmation. Coverage depends on your layout and airflow. Check each product for online availability.</p>
<section className="simple-section">
  <h2>Which diffuser fits your space?</h2>
  <p>For an office reception or a single showroom, compare a <Link className="text-link dark" href="/equipment/hume-commercial-scent-machine-pro">400 ml machine</Link> with an <Link className="text-link dark" href="/equipment/800ml-commercial-diffuser">800 ml diffuser</Link>. The tank size tells you how much oil the unit holds. Compare coverage separately and check how often your team can refill it.</p>
  <p>For a hotel with central air conditioning, ask which rooms share the lobby air supply. If it also serves dining or guest rooms, a local diffuser may be easier to control.</p>
  <div className="platform-local-nav">
    <Link href="/best-aroma-diffuser-machine-hotels">Hotel lobby diffuser guide →</Link>
    <Link href="/hotel-hvac-scent-diffuser-guide">HVAC installation checks →</Link>
    <Link href="/compare">Compare specifications →</Link>
    <Link href="/fragrance-oils">Fragrance oil refills →</Link>
  </div>
</section></section></>}
