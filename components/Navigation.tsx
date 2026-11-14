'use client';

import {useEffect, useRef} from 'react';
import Link from '@/components/PageProgress';
import WhatsAppButton from './WhatsAppButton';

export default function Navigation() {
  const mobile = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (mobile.current && !mobile.current.contains(event.target as Node)) mobile.current.open = false;
    }
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  return <>
    <div className="commerce-desktop">
      <nav aria-label="Main navigation">
        <Link href="/fragrance-oils">Fragrances</Link>
        <Link className="shop-nav-link" href="/shop">Shop</Link>
        <Link href="/offers">Offers</Link>
        <Link href="/industries">Solutions by space</Link>
        <Link href="/search">Search</Link>
      </nav>
    </div>
 <details className="mobile-menu commerce-mobile" ref={mobile} onKeyDown={e=>{if(e.key==='Escape'&&mobile.current){mobile.current.open=false;mobile.current.querySelector('summary')?.focus();}}}><summary aria-label="Navigation menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path className="menu-bars" d="M4 8h16M4 16h16"/><path className="menu-close" d="m6 6 12 12M18 6 6 18"/></svg></summary><nav aria-label="Mobile navigation" onClick={e=>{if((e.target as HTMLElement).closest('a')&&mobile.current)mobile.current.open=false;}}><p className="eyebrow menu-intro">EXPLORE HUME SPACES</p><div className="nav-secondary"><Link href="/fragrance-oils">Fragrances <span aria-hidden="true">→</span></Link><Link href="/shop">Shop <span aria-hidden="true">→</span></Link><Link href="/offers">Offers <span>→</span></Link><Link href="/industries">Solutions by space <span>→</span></Link><Link href="/selector">Find your equipment <span>→</span></Link><Link href="/guides">Guides & FAQs <span>→</span></Link><Link href="/compare">Compare products <span>→</span></Link><Link href="/search">Search the platform <span>→</span></Link><Link href="/faq">Scenting FAQs <span>→</span></Link><Link href="/contact">Contact HUME Spaces <span>→</span></Link></div><WhatsAppButton label="Enquire on WhatsApp" className="button menu-quote"/></nav></details>
  </>;
}
