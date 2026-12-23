import assert from 'node:assert/strict';
import test from 'node:test';
import config from '../next.config';
import { buyerGuides, activeBuyerGuides } from '../lib/buyer-guides';
import { hotelGuideRedirects } from '../lib/hotel-guide-migration';
import { guideRedirects } from '../lib/guide-redirects';
import { consolidatedHotelSlugs } from '../lib/hotel-guide-content';
import { guidePath } from '../lib/guide-path';
import sitemap from '../app/sitemap';

test('hotel redirects resolve directly to published consolidated destinations', async () => {
  const published = new Map(activeBuyerGuides.map(guide => [guide.slug, guide]));
  const original = new Set(buyerGuides.map(guide => guide.slug));
  assert.equal(Object.keys(hotelGuideRedirects).length, 284);
  assert.equal(consolidatedHotelSlugs.length, 16);
  assert.equal(activeBuyerGuides.length, buyerGuides.length - Object.keys(guideRedirects).length);
  const redirects = await config.redirects!();
  for (const [source, target] of Object.entries(hotelGuideRedirects)) {
    assert.ok(original.has(source), source);
    assert.ok(published.has(target), target);
    assert.ok(!published.has(source), source);
    assert.ok(!hotelGuideRedirects[target], target);
    assert.equal(guidePath(source), '/' + target);
    for (const prefix of ['/', '/guides/']) {
      const rule = redirects.find(rule => rule.source === prefix + source);
      assert.ok(rule, prefix + source);
      assert.equal(rule.destination, '/' + target);
      assert.equal(rule.permanent, true);
    }
  }
  for (const slug of consolidatedHotelSlugs) {
    const guide = published.get(slug)!;
    assert.ok(guide.sections.length >= 4, slug);
    assert.ok(guide.sections.reduce((sum, [, body]) => sum + body.length, 0) > 1000, slug);
  }
});

test('production sitemap excludes retired guides and keeps every destination', () => {
  const previous = { ...process.env };
  Object.assign(process.env, {
    NODE_ENV: 'production', VERCEL_ENV: 'production', SITE_NOINDEX: 'false',
    SITE_ORIGIN: 'https://www.humespaces.in',
  });
  try {
    const urls = new Set(sitemap().map(entry => new URL(entry.url).pathname));
    for (const source of Object.keys(hotelGuideRedirects)) assert.ok(!urls.has('/' + source), source);
    for (const target of consolidatedHotelSlugs) assert.ok(urls.has('/' + target), target);
  } finally {
    for (const key of ['NODE_ENV', 'VERCEL_ENV', 'SITE_NOINDEX', 'SITE_ORIGIN']) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
