import assert from 'node:assert/strict';
import test from 'node:test';
import config from '../next.config';
import sitemap from '../app/sitemap';
import { activeBuyerGuides, activeGymEnquiries } from '../lib/buyer-guides';
import { gymCommercialPages } from '../lib/gym-commercial';
import { guideRedirects, gymGuideRedirects } from '../lib/guide-redirects';
import { guidePath } from '../lib/guide-path';

test('both gym URL forms redirect once to a published guide with a direct internal path', async () => {
  const rules = await config.redirects!();
  const originals = new Set(gymCommercialPages.map(g => g.slug));
  const active = new Set(activeBuyerGuides.map(g => g.slug));
  const targets = new Set(Object.values(gymGuideRedirects));
  assert.equal(targets.size, 9);
  assert.equal(Object.keys(gymGuideRedirects).length, 18);
  assert.equal(activeGymEnquiries.length, 32);
  for (const [source, target] of Object.entries(gymGuideRedirects)) {
    assert.ok(originals.has(source) && originals.has(target));
    assert.ok(!active.has(source) && active.has(target));
    assert.ok(!guideRedirects[target]);
    assert.equal(guidePath(source), '/' + target);
    for (const prefix of ['/', '/guides/']) {
      const matches = rules.filter(rule => rule.source === prefix + source);
      assert.equal(matches.length, 1);
      assert.equal(matches[0].destination, '/' + target);
      assert.equal(matches[0].permanent, true);
    }
  }
  for (const slug of ['best-aroma-diffuser-machine-gyms', 'air-conditioning-gym-fragrance-distribution']) {
    assert.ok(active.has(slug));
  }
  for (const slug of targets) {
    const guide = activeGymEnquiries.find(g => g.slug === slug)!;
    assert.ok(guide.sections.length >= 4);
    assert.ok(guide.questions.length >= 2);
    assert.ok(!guide.sections.some(([, body]) => body.includes('1,000–2,000 sq ft')));
  }
});

test('every consolidated gym topic appears once in the sitemap without retired paths', () => {
  const keys = ['NODE_ENV', 'VERCEL_ENV', 'SITE_NOINDEX'];
  const previous = keys.map(key => process.env[key]);
  Object.assign(process.env, { NODE_ENV: 'production', VERCEL_ENV: 'production', SITE_NOINDEX: 'false' });
  try {
    const paths = sitemap().map(entry => new URL(entry.url).pathname);
    for (const source of Object.keys(gymGuideRedirects)) {
      assert.ok(!paths.includes('/' + source) && !paths.includes('/guides/' + source));
    }
    for (const guide of activeGymEnquiries) {
      assert.equal(paths.filter(path => path === '/' + guide.slug).length, 1);
    }
  } finally {
    keys.forEach((key, i) => {
      if (previous[i] === undefined) delete process.env[key];
      else process.env[key] = previous[i];
    });
  }
});
