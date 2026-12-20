'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { analyticsEnabled } from '@/lib/commerce/activity-session';
import { createPageTracker, publicPage, type GoogleTag } from '@/lib/analytics';

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
let trackPage: ReturnType<typeof createPageTracker> | undefined;

function initialize(measurementId: string) {
  const win = window as typeof window & { dataLayer: unknown[]; gtag: GoogleTag };
  win.dataLayer = win.dataLayer || [];
  win.gtag = function () { win.dataLayer.push(arguments); };
  win.gtag('js', new Date());
  trackPage = createPageTracker(win.gtag, measurementId);
  trackPage(new URL(location.href));

  const script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  script.async = true;
  document.head.appendChild(script);
}

export default function Analytics() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try { setEnabled(analyticsEnabled()); } catch { /* Storage unavailable. */ }
    function preferences(event: Event) {
      setEnabled((event as CustomEvent<string>).detail === 'accepted');
    }
    window.addEventListener('hume-analytics-choice', preferences);
    return () => window.removeEventListener('hume-analytics-choice', preferences);
  }, []);

  useEffect(() => {
    if (!enabled || !id || !/^G-[A-Z0-9]+$/.test(id)) return;
    if (trackPage) trackPage(new URL(location.href));
    else if (publicPage(location.pathname)) initialize(id);
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;
    function record(name: string) {
      if (!trackPage || !publicPage(location.pathname)) return;
      const win = window as typeof window & { gtag: GoogleTag };
      win.gtag('event', name, { page_path: location.pathname, page_location: location.origin + location.pathname });
    }
    function click(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.href.startsWith('https://wa.me/')) record('whatsapp_enquiry_click');
    }
    function prepared() { record('whatsapp_enquiry_prepared'); }
    function selection() { record('fragrance_selection_change'); }

    document.addEventListener('click', click);
    window.addEventListener('hume-fragrance-change', selection);
    window.addEventListener('hume-enquiry-prepared', prepared);
    return () => {
      document.removeEventListener('click', click);
      window.removeEventListener('hume-fragrance-change', selection);
      window.removeEventListener('hume-enquiry-prepared', prepared);
    };
  }, [enabled]);

  return null;
}
