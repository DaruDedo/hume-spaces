import test from 'node:test';
import assert from 'node:assert/strict';
import { productOffer, oilProductGroup } from '../lib/product-search';
import { industryPlans } from '../lib/industry-search';
import { products, guides } from '../lib/content';
import { guidePath } from '../lib/guide-path';

test('equipment offers match the public enquiry price or live price and availability', () => {
  for (const product of products) {
    const url = 'https://www.humespaces.in/equipment/' + product.slug;
    const offer = productOffer(url, { online: 0, price: 1, stock: 0 }, product.price);
    assert.deepEqual(offer, { '@type': 'Offer', url, priceCurrency: 'INR', price: product.price.toFixed(2) });
    const online = { online: 1, price: 345600, stock: 1 };
    assert.equal(productOffer(url, online, product.price)?.price, '3456.00');
    assert.equal(productOffer(url, online)?.availability, 'https://schema.org/InStock');
    assert.equal(productOffer(url, { ...online, stock: 0 })?.availability, 'https://schema.org/OutOfStock');
  }
});

test('oil variants have distinct pack URLs and exact prices, excluding unpublished prices', () => {
  const pack = { sku: 'sample-100g', grams: 100, online: 1, stock: 7, price: 51750 };
  const url = 'https://www.humespaces.in/fragrance-oils/sample';
  const group = oilProductGroup(url, 'sample', 'Sample', 'Notes', 'image', [
    pack, { ...pack, online: 0, grams: 50 }, { ...pack, price: 0, grams: 250 },
  ]);
  assert.equal(group?.hasVariant.length, 1);
  assert.equal(group?.hasVariant[0].offers.price, '517.50');
  assert.equal(group?.hasVariant[0].offers.url, url + '?pack=100');
  assert.equal(oilProductGroup(url, 'sample', 'Sample', '', '', []), undefined);
});

test('industry links go straight to published guides and catalogue pages', () => {
  const pages = new Set(['/equipment', '/fragrance-oils', ...products.map(p => '/equipment/' + p.slug), ...guides.map(g => guidePath(g.slug))]);
  for (const plan of Object.values(industryPlans)) {
    for (const [href] of plan!.links) assert.ok(pages.has(href), href);
  }
});
