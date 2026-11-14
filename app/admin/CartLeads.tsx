import Link from '@/components/PageProgress';
import { db, getStockBatch } from '@/lib/commerce/store';
import { cartSchema, itemTotals, rupees, unitPrice } from '@/lib/commerce/shared';
import { saveCartReview } from './actions';
import { periodCutoff } from './periods';
import { date, day, pageNumber, type Query } from './views';

const tabs = [['', 'All carts'], ['active', 'Active'], ['inactive', 'Inactive'], ['reviewed', 'Reviewed']] as const;
type CartRow = { id: string; cart: string; updated: number; review: string | null; notes: string | null };
type CartEvent = { id: string; created: number; path: string; source: string; device: string };
type CartLead = ReturnType<typeof cartDetails>;

function cartDetails(row: CartRow, stock: Awaited<ReturnType<typeof getStockBatch>>, now: number) {
  const lines = cartSchema.parse(JSON.parse(row.cart)).map(item => {
    const product = stock.get(item.sku);
    return product ? { ...item, name: product.name, available: Boolean(product.online) && product.stock >= item.quantity,
      price: unitPrice(product, item.quantity), tax: product.tax } : { ...item, name: item.sku, available: false, price: null, tax: 0 };
  });
  const priced = lines.flatMap(line => line.price === null ? [] : [{ ...line, price: line.price }]);
  return {
    ...row, lines, units: lines.reduce((sum, line) => sum + line.quantity, 0),
    active: row.updated >= now - day,
    totals: priced.length === lines.length ? itemTotals(priced) : null,
  };
}

export default async function CartLeads({ query, period }: { query: Query; period: string }) {
  const now = Date.now();
  const status = tabs.find(([value]) => value === query.status)?.[0] ?? '';
  const select = `SELECT c.*,r.status AS review,r.notes FROM cart_leads c LEFT JOIN cart_lead_reviews r ON r.cart_id=c.id`;
  const [rows, selected, events] = await Promise.all([
    db().prepare(select + ' WHERE c.updated>=? ORDER BY c.updated DESC,c.id').all<CartRow>(periodCutoff(period, now)),
    query.detail ? db().prepare(select + ' WHERE c.id=?').get<CartRow>(query.detail) : undefined,
    query.detail ? db().prepare(`SELECT id,created,path,source,device FROM storefront_events
      WHERE visitor=? AND kind='cart_update' ORDER BY created DESC,id DESC LIMIT 15`).all<CartEvent>(query.detail) : [],
  ]);
  const stock = await getStockBatch([...new Set([...rows, ...(selected ? [selected] : [])]
    .flatMap(row => cartSchema.parse(JSON.parse(row.cart)).map(item => item.sku)))]);
  const carts = rows.map(row => cartDetails(row, stock, now));
  const active = carts.filter(cart => cart.active).length;
  const known = carts.flatMap(cart => cart.totals ? [cart.totals.subtotal] : []);
  const search = query.q?.trim().toLowerCase();
  const matching = carts.filter(cart => !search || [cart.id, ...cart.lines.flatMap(line => [line.name, line.sku])]
    .some(value => value.toLowerCase().includes(search)));
  const groups = {
    '': matching,
    active: matching.filter(cart => cart.active),
    inactive: matching.filter(cart => !cart.active),
    reviewed: matching.filter(cart => cart.review === 'reviewed'),
  };
  const results = [...groups[status]];
  if (query.sort === 'oldest') results.reverse();
  if (query.sort === 'value') results.sort((a, b) => (b.totals?.subtotal ?? -1) - (a.totals?.subtotal ?? -1));
  const pages = Math.max(1, Math.ceil(results.length / 25));
  const page = Math.min(pages, pageNumber(query));
  const href = (changes: Partial<Query>) => {
    const options = { ...query, detail: undefined, ...changes };
    const params = new URLSearchParams();
    for (const key of ['q', 'status', 'sort', 'page', 'detail'] as const) {
      if (options[key]) params.set(key, options[key]);
    }
    return '/admin/carts' + (params.size ? '?' + params : '');
  };
  const metrics = [
    ['Active carts', active], ['Inactive carts', carts.length - active],
    ['Needs review', carts.filter(cart => cart.review !== 'reviewed').length],
    ['Estimated item value', carts.length && !known.length ? 'Unavailable' : rupees(known.reduce((sum, value) => sum + value, 0))],
  ];

  return <div className="checkout-recovery">
    <div className="admin-metrics recovery-metrics">
      {metrics.map(([title, value]) => <div className="admin-card" key={title}><span>{title}</span><strong>{value}</strong></div>)}
    </div>
    {known.length < carts.length && <p className="admin-note">Pricing unavailable for {carts.length - known.length} carts.</p>}
    {selected ? <CartDetail cart={cartDetails(selected, stock, now)} events={events} close={href({})} />
      : query.detail && <p className="admin-card">This cart is no longer available. <Link href={href({})}>Close details</Link></p>}
    <section className="admin-card" aria-label="Cart filters">
      <form className="admin-filters">
        <input type="hidden" name="status" value={status} />
        <label>Search<input type="search" name="q" defaultValue={query.q} maxLength={120} placeholder="Product name, SKU or cart ID" /></label>
        <label>Sort<select name="sort" defaultValue={query.sort}><option value="">Newest activity first</option>
          <option value="oldest">Oldest activity first</option><option value="value">Highest value first</option></select></label>
        <button className="button">Apply filters</button>
        <button className="button outline" name="refresh" value="1">Refresh</button>
      </form>
      <nav className="admin-ranges recovery-tabs" aria-label="Cart status">
        {tabs.map(([value, title]) => <Link key={value} href={href({ status: value, page: undefined })}
          aria-current={value === status ? 'page' : undefined}>{title} <strong>{groups[value].length}</strong></Link>)}
      </nav>
    </section>
    <section className="admin-card recovery-list" aria-label="Cart leads">
      <header><strong>{results.length} carts · {tabs.find(([value]) => value === status)?.[1]}</strong><span>Cart activity · IST</span></header>
      {!results.length && <p>No carts match these filters.</p>}
      {results.slice((page - 1) * 25, page * 25).map(cart => <article className="recovery-row" key={cart.id}>
        <div><strong>Cart {cart.id.slice(0, 8)}</strong><small>{cart.active ? 'Active' : 'Inactive'}</small></div>
        <div><strong>{cart.lines[0]?.name}</strong><small>{cart.lines.length} products · {cart.units} units</small></div>
        <div><strong>{cart.totals ? rupees(cart.totals.subtotal) : 'Unavailable'}</strong><small>{cart.review === 'reviewed' ? 'Reviewed' : 'Needs review'}</small></div>
        <div><strong>{date(cart.updated)}</strong><small>Last cart update</small></div>
        <Link className="button outline" href={href({ detail: cart.id, page: String(page) }) + '#cart-details'}>Details</Link>
      </article>)}
      <nav className="admin-pages" aria-label="Cart pages">
        {page > 1 && <Link href={href({ page: String(page - 1) })}>Previous</Link>}
        <span>Page {page} of {pages}</span>
        {page < pages && <Link href={href({ page: String(page + 1) })}>Next</Link>}
      </nav>
    </section>
  </div>;
}

function CartDetail({ cart, events, close }: { cart: CartLead; events: CartEvent[]; close: string }) {
  return <section className="admin-card recovery-detail" id="cart-details" aria-labelledby="cart-details-title">
    <header><div><h2 id="cart-details-title">Cart details</h2><p>{cart.units} units · {cart.active ? 'Active' : 'Inactive'}</p></div>
      <Link className="button outline" href={close}>Close details</Link></header>
    <div className="admin-report-grid">
      <section className="admin-card"><h3>Cart items</h3>
        <ul className="admin-lines">{cart.lines.map(line => <li key={line.sku}>
          <div><strong>{line.name}</strong><br /><small>{line.sku} · Qty {line.quantity}{line.price !== null && ' · ' + rupees(line.price) + ' each'}
            {!line.available && ' · Currently unavailable'}</small></div>
          <strong>{line.price === null ? 'Unavailable' : rupees(line.price * line.quantity)}</strong>
        </li>)}</ul>
      </section>
      <section className="admin-card"><h3>Estimated pricing</h3>
        {cart.totals ? <dl className="recovery-facts">
          <div><dt>Items before GST</dt><dd>{rupees(cart.totals.beforeTax)}</dd></div>
          <div><dt>GST</dt><dd>{rupees(cart.totals.tax)}</dd></div>
          <div><dt>Item total</dt><dd><strong>{rupees(cart.totals.subtotal)}</strong></dd></div>
          <div><dt>Shipping and offers</dt><dd>Calculated at checkout</dd></div>
        </dl> : <p>Item prices are unavailable.</p>}
      </section>
      <section className="admin-card"><h3>Cart activity</h3>
        {events.length ? <ul className="admin-lines">{events.map(event => <li key={event.id}>
          <span>Cart updated · {event.path}</span><time dateTime={new Date(event.created).toISOString()}>{date(event.created)}</time>
        </li>)}</ul> : <p>Last cart update · {date(cart.updated)}</p>}
      </section>
      <section className="admin-card"><h3>Cart trail</h3>
        <dl className="recovery-facts">
          <div><dt>Cart ID</dt><dd>{cart.id}</dd></div>
          <div><dt>Last cart update</dt><dd>{date(cart.updated)}</dd></div>
          <div><dt>Traffic source</dt><dd>{events[0]?.source ?? 'Unavailable'}</dd></div>
          <div><dt>Device</dt><dd>{events[0]?.device ?? 'Unavailable'}</dd></div>
          <div><dt>Customer contact</dt><dd>Unavailable for anonymous carts</dd></div>
        </dl>
      </section>
    </div>
    <section className="admin-card recovery-followup"><h3>Staff review</h3>
      <form action={saveCartReview} className="commerce-form" key={cart.id}>
        <input type="hidden" name="id" value={cart.id} />
        <label>Review status<select name="status" defaultValue={cart.review ?? 'new'}><option value="new">Needs review</option><option value="reviewed">Reviewed</option></select></label>
        <label>Staff notes<textarea name="notes" defaultValue={cart.notes ?? ''} rows={3} maxLength={2000} /></label>
        <button className="button">Save review</button>
      </form>
    </section>
  </section>;
}
