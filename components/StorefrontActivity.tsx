'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { cartUpdatedEvent, readCart } from '@/lib/commerce/cart-storage';
import { analyticsEnabled, visitWindow as sessionWindow } from '@/lib/commerce/activity-session';
const privatePage = /^\/(admin|checkout|orders|account)(\/|$)/;

function identifiers() {
  const now = Date.now();
  const previous = sessionStorage.getItem('hume-visit');
  const lastSeen = Number(sessionStorage.getItem('hume-visit-time'));
  const resumed = previous && now - lastSeen < sessionWindow;
  const visit = resumed ? previous : crypto.randomUUID();
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const incoming = referrer && referrer.origin !== location.origin ? referrer.hostname : 'direct';
  const source = resumed ? sessionStorage.getItem('hume-visit-source') ?? incoming : incoming;
  const cartId = localStorage.getItem('hume-cart-activity') ?? crypto.randomUUID();
  sessionStorage.setItem('hume-visit', visit);
  sessionStorage.setItem('hume-visit-time', String(now));
  sessionStorage.setItem('hume-visit-source', source);
  localStorage.setItem('hume-cart-activity', cartId);
  return { visit, cartId, source };
}

export default function StorefrontActivity() {
  const path = usePathname();
  const previous = useRef('');
  const syncedCart = useRef(false);
  const cartRequests = useRef<Promise<unknown>>(Promise.resolve());
  useEffect(() => {
    const isPrivate = privatePage.test(path);
    if (isPrivate) previous.current = '';
    function send(kind: 'page_view' | 'click' | 'cart_update' | 'planner_result' | 'withdraw', action?: string, productSku?: string) {
      try {
        if (kind !== 'withdraw' && !analyticsEnabled()) return;
        const ids = kind === 'withdraw'
          ? { visit: sessionStorage.getItem('hume-visit'), cartId: localStorage.getItem('hume-cart-activity'), source: 'direct' }
          : identifiers();
        if (!ids.visit || !ids.cartId) return;
        const body = JSON.stringify({ ...ids, id: crypto.randomUUID(), kind, action, productSku, path: isPrivate ? '/cart' : path,
          device: matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop',
          ...(kind === 'cart_update' ? { cart: readCart() } : {}),
        });
        const request = () => fetch('/api/storefront-activity', {
          method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body,
        }).catch(() => undefined);
        if (kind === 'cart_update' || kind === 'withdraw') cartRequests.current = cartRequests.current.then(request);
        else void request();
      } catch {
        // Browsing and shopping continue if storage or analytics is unavailable.
      }
    }
    function view() {
      if (isPrivate) return;
      if (previous.current === path) return;
      if (!analyticsEnabled()) return;
      previous.current = path;
      send('page_view');
    }
    function preferences(event: Event) {
      if ((event as CustomEvent<string>).detail === 'declined') {
        previous.current = '';
        send('withdraw');
      } else {
        view();
        if (readCart().length) send('cart_update');
      }
    }
    function cart() { send('cart_update'); }
    function planner() { if (!isPrivate) send('planner_result'); }
    function click(event: MouseEvent) {
      if (isPrivate || !event.isTrusted || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>('button[data-track-action], a[href^="https://wa.me/"]');
      if (!control || control.matches(':disabled,[aria-disabled=true]')) return;
      const action = control.dataset.trackAction ?? 'whatsapp_enquiry';
      send('click', action, control.dataset.trackSku);
    }
    try {
      view();
      if (!isPrivate && !syncedCart.current && analyticsEnabled() && readCart().length) {
        syncedCart.current = true;
        cart();
      }
    } catch { /* Storage may be disabled. */ }
    window.addEventListener(cartUpdatedEvent, cart);
    window.addEventListener('hume-analytics-choice', preferences);
    window.addEventListener('hume-planner-result', planner);
    document.addEventListener('click', click, true);
    return () => {
      window.removeEventListener(cartUpdatedEvent, cart);
      window.removeEventListener('hume-analytics-choice', preferences);
      window.removeEventListener('hume-planner-result', planner);
      document.removeEventListener('click', click, true);
    };
  }, [path]);
  return null;
}
