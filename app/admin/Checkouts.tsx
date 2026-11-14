import Link from '@/components/PageProgress';
import { db, getStockBatch, validId } from '@/lib/commerce/store';
import { cartSchema, deliverySchema, itemTotals, rupees, unitPrice, type Delivery, type Line } from '@/lib/commerce/shared';
import { checkoutFields, type CheckoutDraft, type CheckoutField } from '@/lib/commerce/checkout-fields';
import { deliveryDraft, type CheckoutPricing } from '@/lib/commerce/checkout-progress';
import { followupLabels, followupStatuses } from '@/lib/commerce/checkout-recovery';
import CopyCheckoutLink from './CopyCheckoutLink';
import { saveCheckoutFollowup } from './actions';
import { periodCutoff } from './periods';
import { date, pageNumber, ProductLines, type Query } from './views';

const tabs = [
  ['open', 'All open'],
  ['due', 'Follow-up due'],
  ['payment', 'Payment needs attention'],
  ['recent', 'Recently active'],
  ['anonymous', 'No contact details'],
  ['completed', 'Completed'],
  ['lost', 'Lost'],
] as const;

const stages: Record<string, string> = {
  opened: 'Checkout opened', field_saved: 'Details saved', payment_requested: 'Payment requested',
  payment_link_ready: 'Payment link ready', payment_released: 'Reservation released',
  payment_confirmed: 'Payment confirmed', staff_contacted: 'Marked contacted', coupon_changed: 'Coupon updated',
};
const sources: Record<string, string> = { buy: 'Buy now', cart: 'Shopping cart', planner: 'Space planner' };
const money = (value: number | null) => value === null ? 'Unavailable' : rupees(value);
const istInput = (value: number | null) => value ? new Date(value + 330 * 60000).toISOString().slice(0, 16) : '';

type Row = {
  id: string; cart: string; created: number; updated: number; source: string;
  order_id: string | null; attempt: string | null; provider: string | null; expires: number | null;
  delivery: string | null; draft: string | null; lines: string | null; pricing: string | null;
  shipping: number | null; total: number | null; last_field: CheckoutField | null; notes: string | null;
  followup: keyof typeof followupLabels | null; due: number | null; contacted: number | null;
  released: number | null; acquisition: string | null; device: string | null;
};
type Event = { id: string; kind: string; field: CheckoutField | null; created: number };
type Entry = ReturnType<typeof decode>;

function decode(row: Row) {
  const items = cartSchema.parse(JSON.parse(row.cart));
  const draft: CheckoutDraft = row.draft ? JSON.parse(row.draft) : {};
  const delivery = row.delivery ? deliveryDraft(JSON.parse(row.delivery) as Delivery) : null;
  const details = row.order_id || row.attempt ? delivery ?? draft : row.draft ? draft : delivery ?? {};
  const complete = deliverySchema.safeParse({
    ...details, gstBilling: details.gstBillingRequested === 'yes' ? details : undefined,
  }).success;
  const snapshot: CheckoutPricing | null = row.pricing ? JSON.parse(row.pricing) : null;
  const price = row.lines && row.total !== null ? {
    lines: JSON.parse(row.lines) as Line[], shipping: row.shipping, total: row.total, savings: snapshot?.savings ?? 0,
  } : snapshot;
  const stage = row.order_id ? 'Payment confirmed' : row.attempt
    ? row.expires && row.expires * 1000 <= Date.now() ? 'Payment window ended' : row.provider ? 'Awaiting payment' : 'Payment link requested'
    : row.released ? 'Payment reservation released' : complete ? 'Ready for payment'
      : Object.keys(details).length ? 'Details in progress' : 'Checkout opened';
  return { ...row, items, details, price, stage, complete };
}

const select = `SELECT c.id,c.cart,c.created,c.source,c.order_id,c.attempt,c.provider,c.expires,
  c.delivery,c.lines,c.shipping,c.total,p.draft,p.pricing,p.last_field,f.notes,f.status AS followup,f.due,f.contacted,
  COALESCE((SELECT MAX(created) FROM checkout_events WHERE checkout_id=c.id AND kind='payment_released'),0) AS released,
  (SELECT source FROM storefront_events WHERE visit=a.visit AND kind='page_view' ORDER BY created,id LIMIT 1) AS acquisition,
  (SELECT device FROM storefront_events WHERE visit=a.visit AND kind='page_view' ORDER BY created,id LIMIT 1) AS device,
  COALESCE((SELECT MAX(created) FROM checkout_events WHERE checkout_id=c.id AND kind<>'staff_contacted'),p.updated,c.created) AS updated
  FROM checkout AS c LEFT JOIN checkout_progress AS p ON p.checkout_id=c.id
  LEFT JOIN checkout_followups AS f ON f.checkout_id=c.id LEFT JOIN checkout_attribution AS a ON a.checkout_id=c.id`;

function checkoutHref(query: Query, changes: Partial<Query> = {}) {
  const next = { ...query, ...changes };
  const params = new URLSearchParams();
  for (const key of ['q', 'status', 'page', 'sort', 'detail'] as const) {
    if (next[key]) params.set(key, next[key]);
  }
  return '/admin/checkouts' + (params.size ? '?' + params : '');
}

export default async function Checkouts({ query, period }: { query: Query; period: string }) {
  const status = tabs.find(([key]) => key === query.status)?.[0] ?? 'open';
  const now = Date.now();
  const since = periodCutoff(period, now);
  const selectedId = query.detail && validId(query.detail) ? query.detail : null;
  const [records, selected, events] = await Promise.all([
    db().prepare(`SELECT * FROM (${select}) AS recovery WHERE updated>=? OR (order_id IS NULL
      AND COALESCE(followup,'new')<>'lost' AND due<=?) ORDER BY updated DESC,id`).all<Row>(since, now),
    selectedId ? db().prepare(select + ' WHERE c.id=?').get<Row>(selectedId) : undefined,
    selectedId ? db().prepare('SELECT id,kind,field,created FROM checkout_events WHERE checkout_id=? ORDER BY created DESC,id DESC LIMIT 30').all<Event>(selectedId) : [],
  ]);
  const rows = records.map(decode);
  const activeDetail = selected ? decode(selected) : null;
  const stock = await getStockBatch([...new Set([...rows, ...(activeDetail ? [activeDetail] : [])]
    .filter(row => !row.price).flatMap(row => row.items.map(item => item.sku)))]);
  const isOpen = (row: Entry) => !row.order_id && row.followup !== 'lost';
  const reachable = (row: Entry) => /\d{10}/.test((row.details.phone ?? '').replace(/\D/g, ''))
    || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.details.email ?? '');
  const due = (row: Entry) => isOpen(row) && row.due !== null && row.due <= now;
  const payment = (row: Entry) => isOpen(row) && Boolean(row.attempt || row.released);
  const predicates: Record<typeof status, (row: Entry) => boolean> = {
    open: isOpen, due, payment,
    recent: row => isOpen(row) && row.updated > now - 15 * 60000,
    anonymous: row => isOpen(row) && !reachable(row),
    completed: row => Boolean(row.order_id),
    lost: row => !row.order_id && row.followup === 'lost',
  };
  const q = query.q?.trim().toLowerCase();
  const matches = rows.filter(row => !q || [
    row.id, row.order_id, row.details.name, row.details.email, row.details.phone,
    ...row.items.flatMap(item => [item.sku, row.price?.lines.find(line => line.sku === item.sku)?.name ?? stock.get(item.sku)?.name]),
  ].some(value => value?.toLowerCase().includes(q)));
  const filtered = matches.filter(predicates[status]);
  if (query.sort === 'oldest') filtered.reverse();
  if (query.sort === 'value') filtered.sort((a, b) => (b.price?.total ?? -1) - (a.price?.total ?? -1));
  const page = Math.min(pageNumber(query), Math.max(1, Math.ceil(filtered.length / 25)));
  const openRows = rows.filter(isOpen);
  const pricedOpen = openRows.filter(row => row.price?.total != null);
  const metrics = [
    ['Needs follow-up', rows.filter(row => isOpen(row) && reachable(row) && (!row.contacted || due(row))).length],
    ['Follow-up due', rows.filter(due).length],
    ['Payment needs attention', rows.filter(payment).length],
    ['Open checkout value', openRows.length && !pricedOpen.length ? 'Unavailable'
      : rupees(pricedOpen.reduce((total, row) => total + (row.price?.total ?? 0), 0))],
  ];

  const legacyLines = (row: Entry) => row.items.map(item => {
    const product = stock.get(item.sku);
    return { ...item, name: product?.name, price: product ? unitPrice(product, item.quantity) : undefined };
  });
  return <div className="checkout-recovery">
    <div className="admin-metrics recovery-metrics">
      {metrics.map(([name, value]) => <div className="admin-card" key={name}><span>{name}</span><strong>{value}</strong></div>)}
    </div>
    {pricedOpen.length < openRows.length && <p className="admin-note">Totals are unavailable for {openRows.length - pricedOpen.length} open checkouts.</p>}
    {query.detail && (activeDetail
      ? <CheckoutDetails row={activeDetail} events={events} lines={activeDetail.price?.lines ?? legacyLines(activeDetail)}
          close={checkoutHref(query, { detail: undefined })} />
      : <p className="admin-card">Checkout details are unavailable. <Link href={checkoutHref(query, { detail: undefined })}>Return to checkouts</Link></p>)}
    <section className="admin-card" aria-label="Checkout filters">
      <form className="admin-filters">
        <input type="hidden" name="status" value={status} />
        <label>Search<input type="search" name="q" defaultValue={query.q} placeholder="Name, phone, email, product or order ID" maxLength={120} /></label>
        <label>Sort<select name="sort" defaultValue={query.sort}>
          <option value="">Newest activity first</option><option value="oldest">Oldest activity first</option><option value="value">Highest value first</option>
        </select></label>
        <button className="button">Apply filters</button>
        <button className="button outline" name="refresh" value="1">Refresh</button>
      </form>
      <nav className="admin-ranges recovery-tabs" aria-label="Checkout status">
        {tabs.map(([key, title]) => <Link key={key} href={checkoutHref(query, { status: key, page: undefined, detail: undefined })}
          aria-current={status === key ? 'page' : undefined}>{title} <strong>{matches.filter(predicates[key]).length}</strong></Link>)}
      </nav>
    </section>
    <section className="admin-card recovery-list" aria-label="Checkouts">
      <header><strong>{filtered.length} checkouts · {tabs.find(([key]) => key === status)?.[1]}</strong><span>Customer activity · IST</span></header>
      {filtered.length === 0 && <p>No checkouts match these filters.</p>}
      {filtered.slice((page - 1) * 25, page * 25).map(row => {
        const line = row.price?.lines[0] ?? legacyLines(row)[0];
        return <article key={row.id} className="recovery-row">
          <div><strong>{row.details.name || 'Guest checkout'}</strong><small>{row.details.phone || row.details.email || 'Contact details pending'}</small><small>{row.stage}</small></div>
          <div><strong>{line?.name ?? line?.sku}</strong><small>{row.items.reduce((count, item) => count + item.quantity, 0)} units · {sources[row.source] ?? row.source}</small>
            {row.order_id && <Link href={'/admin/orders?q=' + row.order_id}>View order</Link>}</div>
          <div><strong>{money(row.price?.total ?? null)}</strong><small>{row.order_id ? 'Completed' : followupLabels[row.followup ?? 'new']}</small></div>
          <div><strong>{date(row.updated)}</strong><small>{row.due ? 'Follow-up · ' + date(row.due) : 'No follow-up scheduled'}</small></div>
          <Link className="button outline" href={checkoutHref(query, { detail: row.id, page: String(page) }) + '#checkout-details'}>Details</Link>
        </article>;
      })}
      <nav className="admin-pages" aria-label="Checkout pages">
        {page > 1 && <Link href={checkoutHref(query, { page: String(page - 1), detail: undefined })}>Previous</Link>}
        <span>Page {page} of {Math.max(1, Math.ceil(filtered.length / 25))}</span>
        {filtered.length > page * 25 && <Link href={checkoutHref(query, { page: String(page + 1), detail: undefined })}>Next</Link>}
      </nav>
    </section>
  </div>;
}

function CheckoutDetails({ row, events, lines, close }: {
  row: Entry; events: Event[]; lines: Parameters<typeof ProductLines>[0]['lines']; close: string;
}) {
  const billing = row.price && itemTotals(row.price.lines);
  const checkout = '/checkout/' + row.id;
  const phone = (row.details.phone ?? '').replace(/\D/g, '');
  const whatsapp = /^\d{10}$/.test(phone) ? '91' + phone : /^91\d{10}$/.test(phone) ? phone : null;
  const customer = Object.entries(checkoutFields).filter(([key]) => key !== 'gstBillingRequested');
  return <section className="admin-card recovery-detail" id="checkout-details" aria-labelledby="checkout-details-title">
    <header><div><h2 id="checkout-details-title">Checkout details</h2><p>{row.details.name || 'Guest checkout'} · {row.stage}</p></div>
      <Link className="button outline" href={close}>Close details</Link></header>
    <section className="admin-card">
      <h3>Checkout activity</h3>
      <p>Last recorded step · {row.stage}</p>
      {events.length ? <details><summary>Recent activity · {events.length} events</summary><ul className="admin-lines">
        {events.map(event => <li key={event.id}><span>{stages[event.kind] ?? event.kind}{event.field ? ' · ' + checkoutFields[event.field] : ''}</span><time dateTime={new Date(event.created).toISOString()}>{date(event.created)}</time></li>)}
      </ul></details> : <p>Checkout created {date(row.created)}.</p>}
    </section>
    <section className="admin-card recovery-followup">
      <h3>Follow-up plan</h3>
      <p>Last contacted · {row.contacted ? date(row.contacted) : 'No contact recorded'}</p>
      {row.order_id ? <Link href={'/admin/orders?q=' + row.order_id}>View confirmed order</Link> : <>
        <CopyCheckoutLink path={checkout} />
        {whatsapp && <a className="text-link dark" href={'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent('Hi, this is HUME Spaces. Can we help with your checkout?')} target="_blank" rel="noreferrer">Draft WhatsApp message</a>}
        {row.details.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.details.email) && <a className="text-link dark" href={'mailto:' + encodeURIComponent(row.details.email) + '?subject=Your%20HUME%20Spaces%20checkout'}>Draft email</a>}
        <form action={saveCheckoutFollowup} className="commerce-form" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <div className="admin-report-grid">
            <label>Lead status<select name="status" defaultValue={row.followup ?? 'new'}>{followupStatuses.map(value => <option key={value} value={value}>{followupLabels[value]}</option>)}</select></label>
            <label>Next follow-up (IST)<input name="due" type="datetime-local" defaultValue={istInput(row.due)} /></label>
          </div>
          <label>Staff notes<textarea name="notes" defaultValue={row.notes ?? ''} rows={3} maxLength={2000} /></label>
          <div className="commerce-actions"><button className="button" name="operation" value="save">Save follow-up</button>
            <button className="button outline" name="operation" value="contacted">Mark contacted</button></div>
        </form>
      </>}
    </section>
    <div className="admin-report-grid">
      <section className="admin-card"><h3>Billing calculation</h3>
        {billing && row.price ? <dl className="recovery-facts">
          <div><dt>Items before GST</dt><dd>{rupees(billing.beforeTax)}</dd></div>
          <div><dt>GST</dt><dd>{rupees(billing.tax)}</dd></div>
          <div><dt>Shipping</dt><dd>{row.price.shipping === 0 ? 'Free' : money(row.price.shipping)}</dd></div>
          {row.price.savings > 0 && <div><dt>Savings included</dt><dd>{rupees(row.price.savings)}</dd></div>}
          <div><dt>Grand total</dt><dd><strong>{money(row.price.total)}</strong></dd></div>
        </dl> : <p>Billing snapshot unavailable for this checkout.</p>}
      </section>
      <section className="admin-card"><h3>Cart snapshot</h3>
        {!row.price && <p>Prices below reflect the current catalogue.</p>}
        <ProductLines lines={lines} />
      </section>
      <section className="admin-card"><h3>Customer details</h3>
        <dl className="recovery-facts">{customer.map(([field, name]) => <div key={field}><dt>{name}</dt><dd>{row.details[field as CheckoutField] || '—'}</dd></div>)}</dl>
      </section>
      <section className="admin-card"><h3>Checkout trail</h3>
        <dl className="recovery-facts">
          <div><dt>Checkout ID</dt><dd>{row.id}</dd></div>
          <div><dt>Created</dt><dd>{date(row.created)}</dd></div>
          <div><dt>Checkout form</dt><dd>{row.complete ? 'Complete' : Object.keys(row.details).length ? 'Partial' : 'Empty'}</dd></div>
          <div><dt>Last activity</dt><dd>{date(row.updated)}</dd></div>
          <div><dt>Last edited field</dt><dd>{row.last_field ? checkoutFields[row.last_field] : '—'}</dd></div>
          {row.expires && !row.order_id && <div><dt>Payment window ends</dt><dd>{date(row.expires * 1000)}</dd></div>}
          <div><dt>Checkout entry</dt><dd>{sources[row.source] ?? row.source}</dd></div>
          <div><dt>Traffic source</dt><dd>{row.acquisition ?? 'Unavailable'}</dd></div>
          <div><dt>Device</dt><dd>{row.device ?? 'Unavailable'}</dd></div>
        </dl>
      </section>
    </div>
  </section>;
}
