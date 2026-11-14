import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { db, transaction } from './database';
import { checkoutDraftSchema, type CheckoutDraft, type CheckoutField } from './checkout-fields';
import type { Delivery, Line } from './shared';

export type CheckoutPricing = { lines: Line[]; shipping: number | null; total: number | null; savings: number };
export function checkoutPricing(quote: {
  lines: Line[]; shipping: number; total: number; offer: { discount: number; shippingDiscount: number } | null;
}): CheckoutPricing {
  return {
    lines: quote.lines, shipping: Number.isFinite(quote.shipping) ? quote.shipping : null,
    total: Number.isFinite(quote.total) ? quote.total : null,
    savings: (quote.offer?.discount ?? 0) + (quote.offer?.shippingDiscount ?? 0),
  };
}

export function deliveryDraft(delivery: Delivery): CheckoutDraft {
  const { gstBilling, ...contact } = delivery;
  return { ...contact, ...(gstBilling && { ...gstBilling, gstBillingRequested: 'yes' as const }) };
}
export type CheckoutProgress = {
  owner: string | null; draft: string | null; last_field: CheckoutField | null;
  updated: number; pricing: string | null;
};

const cookieName = (id: string) => 'hume_checkout_' + id;
const digest = (token: string) => createHash('sha256').update(token).digest('hex');

export async function newCheckoutOwner(id: string) {
  const token = randomBytes(24).toString('base64url');
  (await cookies()).set(cookieName(id), token, {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production',
    path: '/checkout/' + id, maxAge: 30 * 86400,
  });
  return digest(token);
}

export async function checkoutOwner(id: string) {
  const token = (await cookies()).get(cookieName(id))?.value;
  return token ? digest(token) : null;
}

export async function ownCheckoutDraft(id: string): Promise<CheckoutDraft> {
  const owner = await checkoutOwner(id);
  if (!owner) return {};
  const row = await db().prepare('SELECT draft FROM checkout_progress WHERE checkout_id=? AND owner=?')
    .get<{ draft: string | null }>(id, owner);
  return row?.draft ? checkoutDraftSchema.parse(JSON.parse(row.draft)) : {};
}

export function checkoutEvent(id: string, kind: string, field: CheckoutField | null = null, now = Date.now()) {
  return db().prepare('INSERT INTO checkout_events (id,checkout_id,kind,field,created) VALUES (?,?,?,?,?)')
    .run(randomUUID(), id, kind, field, now);
}

export async function writeCheckoutDraft(id: string, draft: CheckoutDraft, field: CheckoutField) {
  const owner = await checkoutOwner(id) ?? await newCheckoutOwner(id);
  return transaction(async () => {
    const row = await db().prepare(`SELECT checkout_progress.owner, draft, attempt, order_id
      FROM checkout LEFT JOIN checkout_progress ON checkout_id=checkout.id WHERE checkout.id=?`)
      .get<{ owner: string | null; draft: string | null; attempt: string | null; order_id: string | null }>(id);
    if (!row || row.attempt || row.order_id || (row.owner && row.owner !== owner)) return false;
    const snapshot = JSON.stringify(draft);
    if (row.draft === snapshot) return true;
    const now = Date.now();
    await db().prepare(`INSERT INTO checkout_progress (checkout_id,owner,draft,last_field,updated) VALUES (?,?,?,?,?)
      ON CONFLICT(checkout_id) DO UPDATE SET owner=excluded.owner,draft=excluded.draft,
        last_field=excluded.last_field,updated=excluded.updated`).run(id, owner, snapshot, field, now);
    await checkoutEvent(id, 'field_saved', field, now);
    return true;
  });
}
