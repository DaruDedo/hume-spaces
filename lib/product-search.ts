import { oilWeightLabel } from './commerce/oil-sizes';

type Listing = { online: number; stock: number; price: number };
type Pack = Listing & { sku: string; grams: number };

// The store tracks paise. Enquiry-only equipment shows its public catalogue
// price, but does not make a stock or delivery promise.
export function productOffer(url: string, listing?: Listing, enquiryRupees?: number) {
  const price = listing?.online ? listing.price / 100 : enquiryRupees;
  if (price === undefined || !Number.isFinite(price) || price <= 0) return;
  return {
    '@type': 'Offer', url, priceCurrency: 'INR', price: price.toFixed(2),
    ...(listing?.online ? {
      availability: listing.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    } : {}),
  };
}

export function oilProductGroup(url: string, sku: string, name: string, description: string, image: string, packs: Pack[]) {
  const hasVariant = packs.flatMap(pack => {
    const variantUrl = url + '?pack=' + pack.grams;
    const offers = productOffer(variantUrl, pack);
    if (!offers) return [];
    const size = oilWeightLabel(pack.grams);
    return [{
      '@type': 'Product', name: name + ' · ' + size, sku: pack.sku,
      url: variantUrl, size, image, description, offers,
    }];
  });
  if (!hasVariant.length) return;
  return {
    '@context': 'https://schema.org', '@type': 'ProductGroup', productGroupID: sku,
    url, name, image, description, brand: { '@type': 'Brand', name: 'HUME Spaces' },
    variesBy: ['https://schema.org/size'], hasVariant,
  };
}
