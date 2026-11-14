'use server';
import { commerceStorageConfigured } from '@/lib/commerce/database';

import { after } from 'next/server';
import { catalogueHref, catalogueItem } from '@/lib/commerce/catalogue';
import { cartSchema, deliverySchema } from '@/lib/commerce/shared';
import { createCheckout, db, getCheckout, getStock, quote, reserve, transaction, validId } from '@/lib/commerce/store';
import { couponPattern } from '@/lib/commerce/promotions';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/commerce/admin';
import { openPayment, paymentReady, reconcile, reconcileExpired } from '@/lib/commerce/payments';
import { sendPendingNotifications } from '@/lib/commerce/notifications';
import { propertySearchTerm } from '@/lib/property-search-term';
import { z } from 'zod';
import { checkoutDraftSchema, checkoutFields, type CheckoutField } from '@/lib/commerce/checkout-fields';
import { checkoutEvent, checkoutOwner, checkoutPricing, newCheckoutOwner, writeCheckoutDraft } from '@/lib/commerce/checkout-progress';

export async function saveCheckoutDraft(id: string, input: unknown, field: CheckoutField) {
  const draft = checkoutDraftSchema.safeParse(input);
  if (!validId(id) || !draft.success || !Object.hasOwn(checkoutFields, field)) return false;
  try {
    return await writeCheckoutDraft(id, draft.data, field);
  } catch {
    return false;
  }
}

export async function recordPropertyType(input: unknown) {
  const term = propertySearchTerm(input);
  if (!term || !commerceStorageConfigured()) return;
  await db().prepare(`INSERT INTO property_type_requests (term) VALUES (?)
    ON CONFLICT(term) DO UPDATE SET requests=property_type_requests.requests+1`).run(term.toLowerCase());
}

export async function cardAvailability() {
  if (!commerceStorageConfigured()) return {};
  const rows = await db().prepare('SELECT sku.sku, price, online, stock, archived FROM sku JOIN catalogue USING(sku)')
    .all<{ sku: string; price: number; online: number; stock: number; archived: number }>();
  return Object.fromEntries(rows.map(row => [row.sku, { price: row.price, online: row.online === 1 && !row.archived, available: row.stock > 0, archived: row.archived === 1 }]));
}

export async function cartDetails(input: unknown) {
  const parsed = cartSchema.safeParse(input);
  if (!parsed.success) return [];
  return Promise.all(parsed.data.map(async line => {
    const entry = await catalogueItem(line.sku);
    const product = entry ? await getStock(line.sku) : undefined;
    return { ...line, product, category: entry?.category, href: product ? catalogueHref(entry?.parent_sku ?? line.sku) : '/shop', image: product ? entry?.image : undefined };
  }));
}

export async function startCheckout(input: unknown, source: 'cart' | 'buy' | 'planner', visit?: string) {
  const parsed = cartSchema.safeParse(input);
  if (!parsed.success || !['cart', 'buy', 'planner'].includes(source)) return { error: 'Check the items and quantities in your cart.' };
  try {
    await reconcileExpired();
    const attribution = visit && !(await isAdmin()) ? z.string().uuid().safeParse(visit).data : undefined;
    return { url: '/checkout/' + await createCheckout(parsed.data, source, attribution, newCheckoutOwner) };
  } catch {
    return { error: 'Some items are unavailable in the requested quantity. Review your cart and try again.' };
  }
}

export async function changeCheckoutCoupon(id: string, input: string | null) {
  if (!validId(id) || (input !== null && (typeof input !== 'string' || input.length > 32))) return 'Enter a valid coupon code.';
  const code = input?.trim().toUpperCase() ?? null;
  if (code !== null && !couponPattern.test(code)) return 'Enter a valid coupon code.';
  try {
    const error = await transaction(async () => {
      const checkout = await getCheckout(id);
      if (!checkout || checkout.attempt || checkout.order_id) return 'This checkout can no longer be changed.';
      const priced = await quote(JSON.parse(checkout.cart), code);
      if (code && !priced.couponAccepted) return 'This code is unavailable or your items do not meet its conditions.';
      await db().prepare(`INSERT INTO checkout_promotions (checkout_id,code) VALUES (?,?)
        ON CONFLICT(checkout_id) DO UPDATE SET code=excluded.code`).run(id, code);
      await db().prepare(`INSERT INTO checkout_progress (checkout_id,updated,pricing) VALUES (?,?,?)
        ON CONFLICT(checkout_id) DO UPDATE SET pricing=excluded.pricing`)
        .run(id, Date.now(), JSON.stringify(checkoutPricing(priced)));
      await checkoutEvent(id, 'coupon_changed');
    });
    if (error) return error;
    revalidatePath('/checkout/' + id);
  } catch {
    return 'Could not update the coupon. Try again.';
  }
}

export async function savedCheckoutSummaries(input: unknown) {
  if (!Array.isArray(input) || input.length > 20 || !commerceStorageConfigured()) return [];
  const ids = [...new Set(input.filter((id): id is string => typeof id === 'string' && validId(id)))];
  const summaries = await Promise.all(ids.map(async id => {
    const checkout = await getCheckout(id);
    if (!checkout) return null;
    const cart = cartSchema.parse(JSON.parse(checkout.cart));
    const first = await catalogueItem(cart[0].sku);
    return {
      id,
      created: checkout.created,
      title: first?.name ?? 'Scenting products',
      additionalProducts: cart.length - 1,
      quantity: cart.reduce((sum, item) => sum + item.quantity, 0),
      paymentStarted: Boolean(checkout.attempt),
      orderId: checkout.order_id,
    };
  }));
  return summaries.filter(summary => summary !== null);
}

export async function startPayment(id: string, form: FormData) {
  if (!validId(id)) return { error: 'Checkout not found.' };
  if (!paymentReady()) return { error: 'Online payment is being configured.' };
  try {
    let checkout = await getCheckout(id);
    if (!checkout) return { error: 'Checkout not found.' };
    if (checkout.attempt) {
      await reconcile(checkout);
      checkout = (await getCheckout(id))!;
    }
    if (checkout.order_id) return { url: '/orders/' + checkout.order_id };
    if (checkout.attempt) return { url: await openPayment(checkout) };
    const delivery = deliverySchema.safeParse({
      ...Object.fromEntries(form),
      gstBilling: form.get('gstBillingRequested') === 'yes' ? {
        gstin: form.get('gstin'),
        businessName: form.get('businessName'),
        billingAddress: form.get('billingAddress'),
      } : undefined,
    });
    if (!delivery.success) {
      return { error: delivery.error.issues.some(issue => issue.path[0] === 'gstBilling')
        ? 'Check the GSTIN, registered business name and billing address.'
        : 'Check your delivery details, including the email, phone and PIN code.' };
    }
    const expected = Number(form.get('total'));
    try {
      checkout = await reserve(id, delivery.data, expected, await checkoutOwner(id));
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Unable to reserve these items.' };
    }
    return { url: await openPayment(checkout) };
  } catch {
    return { error: 'Payment is temporarily unavailable. You can retry using this checkout link.' };
  }
}

export async function checkPayment(id: string) {
  if (!validId(id)) return { error: 'Checkout not found.' };
  try {
    const checkout = await getCheckout(id);
    if (!checkout) return { error: 'Checkout not found.' };
    if (checkout.order_id) return { url: '/orders/' + checkout.order_id };
    const order = await reconcile(checkout);
    if (!order) return { error: 'Payment has not been confirmed yet. If you already paid, check again shortly.' };
    after(() => sendPendingNotifications(order.id));
    return { url: '/orders/' + order.id };
  } catch {
    return { error: 'Payment status is temporarily unavailable. Please check again.' };
  }
}
