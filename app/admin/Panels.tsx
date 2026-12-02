import Link from '@/components/PageProgress';
import { db, shippingFee } from '@/lib/commerce/store';
import { deliveryJsonField } from '@/lib/commerce/database';
import { commerceEmailConfigured } from '@/lib/commerce/notifications';
import { deliveryMessage } from '@/lib/commerce/preferences';
import { rupees, type Line } from '@/lib/commerce/shared';
import { paymentReady } from '@/lib/commerce/payments';
import { maintain, updateShipping } from './actions';
import { periodCutoff } from './periods';
import { trackedActions } from '@/lib/commerce/tracked-actions';
import { date, Filters, label, pageNumber, Pager, type Query } from './views';

const inactiveWindow = 24 * 60 * 60 * 1000;
type Count = { name: string; count: number };
type ActivityRow = { id: string; action: string; subject: string; created: number };

function RankedList({ title, rows }: { title: string; rows: Count[] }) {
  const max = Math.max(1, ...rows.map(row => Number(row.count)));
  return <section className="admin-card">
    <h2>{title}</h2>
    {rows.length ? <ul className="admin-ranking">{rows.map(row => <li key={row.name}>
      <span>{row.name}</span><strong>{row.count}</strong>
      <meter min={0} max={max} value={row.count} aria-label={row.name} />
    </li>)}</ul> : <p>No activity in this period.</p>}
  </section>;
}

export async function Dashboard({ period, analytics }: { period: string; analytics: boolean }) {
  const now = Date.now();
  const start = periodCutoff(period, now);
  const previousStart = start === 0 ? null : start - (now - start);
  const store = db();
  const [traffic, checkouts, orders, active, attention] = await Promise.all([
    store.prepare(`SELECT COUNT(DISTINCT CASE WHEN kind='page_view' THEN visit END) AS visits,
      COUNT(DISTINCT CASE WHEN kind='page_view' THEN visitor END) AS visitors,
      SUM(CASE WHEN kind='click' AND action IS NOT NULL THEN 1 ELSE 0 END) AS clicks,
      SUM(CASE WHEN kind='page_view' THEN 1 ELSE 0 END) AS views,
      COUNT(DISTINCT CASE WHEN kind='cart_update' THEN visit END) AS cart_visits,
      SUM(CASE WHEN kind='planner_result' THEN 1 ELSE 0 END) AS plans FROM storefront_events WHERE created>=?`)
      .get<{ visits: number; visitors: number; clicks: number; views: number; cart_visits: number; plans: number }>(start),
    store.prepare('SELECT COUNT(*) AS count FROM checkout WHERE created>=?').get<{ count: number }>(start),
    store.prepare(`SELECT COUNT(*) AS count, SUM(CASE WHEN state IN ('paid','packed','shipped') THEN total ELSE 0 END) AS revenue
      FROM orders WHERE created>=?`).get<{ count: number; revenue: number }>(start),
    store.prepare('SELECT COUNT(*) AS count FROM cart_leads WHERE updated>=?').get<{ count: number }>(now - inactiveWindow),
    store.prepare(`SELECT
      (SELECT COUNT(*) FROM orders WHERE state='paid' AND created>=?) AS pack,
      (SELECT COUNT(*) FROM orders WHERE state='packed' AND created>=?) AS ship,
      (SELECT COUNT(*) FROM sku JOIN catalogue USING(sku) WHERE online=1 AND archived=0 AND stock<=3) AS low,
      (SELECT COUNT(*) FROM notifications WHERE sent IS NULL AND due<=?) AS emails`)
      .get<{ pack: number; ship: number; low: number; emails: number }>(start, start, now),
  ]);
  const metrics = [
    ...(analytics ? [['Unique browsers', traffic?.visitors ?? 0], ['Key button clicks', traffic?.clicks ?? 0]] : []),
    ['Visits', traffic?.visits ?? 0], ['Page views', traffic?.views ?? 0],
    ['Active carts · last 24 hours', active?.count ?? 0], ['Checkouts started', checkouts?.count ?? 0],
    ['Confirmed orders', orders?.count ?? 0], ['Paid order value', rupees(Number(orders?.revenue ?? 0))],
  ];
  return <>
    <div className="admin-metrics">{metrics.map(([name, value]) => <div className="admin-card" key={name}>
      <span>{name}</span><strong>{value}</strong>
    </div>)}</div>
    {analytics ? <AnalyticsDetails start={start} previousStart={previousStart} traffic={traffic} /> : <section className="admin-card">
      <h2>Needs attention</h2>
      <div className="admin-task-list">
        <Link href="/admin/orders?status=paid"><strong>{attention?.pack ?? 0}</strong> to pack</Link>
        <Link href="/admin/orders?status=packed"><strong>{attention?.ship ?? 0}</strong> to ship</Link>
        <Link href="/admin/catalogue?status=low_stock"><strong>{attention?.low ?? 0}</strong> low-stock SKUs</Link>
        <Link href="/admin/activity"><strong>{attention?.emails ?? 0}</strong> emails due</Link>
      </div>
      <Link href="/admin/analytics">Open traffic reports</Link>
    </section>}
  </>;
}

async function AnalyticsDetails({ start, previousStart, traffic }: { start: number; previousStart: number | null; traffic?: { cart_visits: number; plans: number } }) {
  const store = db();
  const [pages, sources, devices, entrances, paths, properties, previous, funnel, productPages, clicks, clickDetails, recentVisitors] = await Promise.all([
    store.prepare(`SELECT path AS name,COUNT(*) AS count FROM storefront_events
      WHERE created>=? AND kind='page_view' GROUP BY path ORDER BY count DESC,path LIMIT 12`).all<Count>(start),
    store.prepare(`SELECT source AS name,COUNT(DISTINCT visit) AS count FROM storefront_events
      WHERE created>=? AND kind='page_view' GROUP BY source ORDER BY count DESC,source LIMIT 10`).all<Count>(start),
    store.prepare(`SELECT device AS name,COUNT(DISTINCT visit) AS count FROM storefront_events
      WHERE created>=? AND kind='page_view' GROUP BY device ORDER BY count DESC,device`).all<Count>(start),
    store.prepare(`SELECT path AS name,COUNT(*) AS count FROM (
      SELECT path, ROW_NUMBER() OVER (PARTITION BY visit ORDER BY created,id) AS position
      FROM storefront_events WHERE kind='page_view' AND created>=?
    ) AS entries WHERE position=1 GROUP BY path ORDER BY count DESC,path LIMIT 10`).all<Count>(start),
    store.prepare(`SELECT previous || ' → ' || path AS name,COUNT(*) AS count FROM (
      SELECT path, LAG(path) OVER (PARTITION BY visit ORDER BY created,id) AS previous
      FROM storefront_events WHERE kind='page_view' AND created>=?
    ) AS steps WHERE previous IS NOT NULL AND previous<>path GROUP BY previous,path ORDER BY count DESC LIMIT 10`).all<Count>(start),
    store.prepare('SELECT term AS name,requests AS count FROM property_type_requests ORDER BY requests DESC,term LIMIT 12').all<Count>(),
    previousStart === null ? undefined : store.prepare(`SELECT COUNT(DISTINCT visit) AS visits, COUNT(*) AS views
      FROM storefront_events WHERE kind='page_view' AND created>=? AND created<?`)
      .get<{ visits: number; views: number }>(previousStart, start),
    store.prepare(`SELECT
      (SELECT COUNT(DISTINCT visit) FROM storefront_events WHERE created>=? AND kind='page_view'
        AND (path LIKE '/equipment/%' OR path LIKE '/fragrance-oils/%')) AS product_visits,
      (SELECT COUNT(DISTINCT visit) FROM checkout_attribution JOIN checkout ON checkout.id=checkout_attribution.checkout_id
        WHERE checkout.created>=?) AS checkout_visits,
      (SELECT COUNT(DISTINCT visit) FROM checkout_attribution JOIN orders ON orders.checkout_id=checkout_attribution.checkout_id
        WHERE orders.created>=?) AS order_visits`)
      .get<{ product_visits: number; checkout_visits: number; order_visits: number }>(start, start, start),
    store.prepare(`SELECT path AS name,COUNT(*) AS count FROM storefront_events
      WHERE created>=? AND kind='page_view' AND (path LIKE '/equipment/%' OR path LIKE '/fragrance-oils/%')
      GROUP BY path ORDER BY count DESC,path LIMIT 10`).all<Count>(start),
    store.prepare(`SELECT action AS name,COUNT(*) AS count FROM storefront_events
      WHERE created>=? AND kind='click' AND action IS NOT NULL GROUP BY action ORDER BY count DESC,action`).all<Count>(start),
    store.prepare(`SELECT e.action,e.path,e.product_sku,s.name AS product,COUNT(*) AS clicks,COUNT(DISTINCT e.visit) AS visits
      FROM storefront_events e LEFT JOIN sku s ON s.sku=e.product_sku
      WHERE e.created>=? AND e.kind='click' AND e.action IS NOT NULL
      GROUP BY e.action,e.path,e.product_sku,s.name ORDER BY clicks DESC,e.action,e.path,e.product_sku LIMIT 30`)
      .all<{ action: keyof typeof trackedActions; path: string; product_sku: string | null; product: string | null; clicks: number; visits: number }>(start),
    store.prepare(`SELECT visitor, COUNT(DISTINCT visit) AS visits,
      SUM(CASE WHEN kind='page_view' THEN 1 ELSE 0 END) AS views,
      SUM(CASE WHEN kind='click' AND action IS NOT NULL THEN 1 ELSE 0 END) AS clicks, MAX(created) AS last_seen
      FROM storefront_events WHERE visitor IS NOT NULL AND created>=?
      GROUP BY visitor ORDER BY last_seen DESC,visitor LIMIT 20`)
      .all<{ visitor: string; visits: number; views: number; clicks: number; last_seen: number }>(start),
  ]);
  return <>
    <section className="admin-card admin-button-analytics">
      <h2>Button analytics</h2>
      <ul className="admin-task-list admin-action-totals">{Object.entries(trackedActions).map(([action, title]) =>
        <li key={action}><span>{title}</span><strong>{clicks.find(row => row.name === action)?.count ?? 0}</strong></li>)}</ul>
      {clickDetails.length > 0 ? <ul className="admin-lines">{clickDetails.map(row =>
        <li key={JSON.stringify([row.action, row.path, row.product_sku])}>
          <span><strong>{trackedActions[row.action]}</strong>{row.product || row.product_sku ? ' · ' + (row.product ?? row.product_sku) : ''}
            <br /><small>{row.path}</small></span>
          <span>{row.clicks} {Number(row.clicks) === 1 ? 'click' : 'clicks'} · {row.visits} {Number(row.visits) === 1 ? 'visit' : 'visits'}</span>
        </li>)}</ul> : <p>No key button clicks recorded in this date range.</p>}
    </section>
    <section className="admin-card">
      <h2>Shopping activity</h2>
      <p>{traffic?.cart_visits ?? 0} tracked visits with cart changes · {traffic?.plans ?? 0} property plans generated</p>
      {previousStart !== null && <p>Previous period: {previous?.visits ?? 0} tracked visits and {previous?.views ?? 0} page views.</p>}
      <ol className="admin-lines">
        <li><span>Viewed a product</span><strong>{funnel?.product_visits ?? 0}</strong></li>
        <li><span>Changed their cart</span><strong>{traffic?.cart_visits ?? 0}</strong></li>
        <li><span>Started checkout</span><strong>{funnel?.checkout_visits ?? 0}</strong></li>
        <li><span>Placed a confirmed order</span><strong>{funnel?.order_visits ?? 0}</strong></li>
      </ol>
    </section>
    <div className="admin-report-grid">
      <RankedList title="Top pages" rows={pages} /><RankedList title="Landing pages" rows={entrances} />
      <RankedList title="Common page-to-page paths" rows={paths} /><RankedList title="Traffic sources" rows={sources} />
      <RankedList title="Screen sizes" rows={devices} /><RankedList title="Requested property types · all time" rows={properties} />
      <RankedList title="Popular product pages" rows={productPages} />
    </div>
    <section className="admin-card">
      <h2>Recent anonymous visitors</h2>
      {recentVisitors.length ? <ul className="admin-lines">{recentVisitors.map(visitor => <li key={visitor.visitor}>
        <span>{visitor.visitor.slice(0, 8)} · {date(visitor.last_seen)}</span>
        <strong>{visitor.visits} visits · {visitor.views} views · {visitor.clicks} clicks</strong>
      </li>)}</ul> : <p>No anonymous visitors in this period.</p>}
    </section>
  </>;
}

type Customer = { email: string; name: string; orders: number; checkouts: number; last_seen: number };

export async function Customers({ query, period }: { query: Query; period: string }) {
  const page = pageNumber(query);
  const search = '%' + (query.q ?? '').toLowerCase().slice(0, 120) + '%';
  const email = deliveryJsonField('email');
  const name = deliveryJsonField('name');
  const rows = await db().prepare(`SELECT LOWER(${email}) AS email, MAX(${name}) AS name,
    SUM(CASE WHEN order_id IS NULL THEN 0 ELSE 1 END) AS orders,
    SUM(CASE WHEN order_id IS NULL THEN 1 ELSE 0 END) AS checkouts, MAX(created) AS last_seen
    FROM checkout WHERE delivery IS NOT NULL AND created>=? AND (LOWER(${email}) LIKE ? OR LOWER(${name}) LIKE ?)
    GROUP BY LOWER(${email}) ORDER BY last_seen DESC,email LIMIT 51 OFFSET ?`)
    .all<Customer>(periodCutoff(period), search, search, (page - 1) * 50);
  return <>
    <Filters query={query} placeholder="Customer name or email" />
    {!rows.length && <p className="admin-card">No matching customers.</p>}
    {rows.slice(0, 50).map(row => <section className="admin-card admin-customer" key={row.email}>
      <h2>{row.name}</h2><p>{row.email} · Last checkout {date(row.last_seen)}</p>
      <div className="admin-pages">
        <Link href={'/admin/orders?q=' + encodeURIComponent(row.email)}>{row.orders} orders</Link>
        <Link href={'/admin/checkouts?q=' + encodeURIComponent(row.email)}>{row.checkouts} open checkouts</Link>
      </div>
    </section>)}
    <Pager query={query} page={page} more={rows.length > 50} />
  </>;
}

type SalesOrder = { lines: string; total: number; created: number };
type SalePoint = { label: string; value: number };
type ProductSale = { sku: string; name: string; units: number; value: number };

const paidStates = "'paid','packed','shipped'";
const comparison = (current: number, previous: number, label: string) => previous > 0
  ? `${current >= previous ? '+' : ''}${Math.round((current - previous) / previous * 100)}% ${label}`
  : current > 0 ? `New ${label}` : `No prior sales ${label}`;

function istDay(time: number) {
  const date = new Date(time + 330 * 60_000);
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

function shortDay(value: string) {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(value + 'T00:00:00Z'));
}

export async function Sales({ period }: { period: string }) {
  const now = Date.now();
  const start = periodCutoff(period, now);
  const duration = start === 0 ? null : now - start;
  const previousStart = duration === null ? null : start - duration;
  const windowStart = start === 0 ? now - 365 * 86400_000 : start;
  const [currentOrders, previousOrders, products] = await Promise.all([
    db().prepare(`SELECT lines,total,created FROM orders WHERE state IN (${paidStates}) AND created>=? ORDER BY created`)
      .all<SalesOrder>(start),
    previousStart === null ? Promise.resolve([] as SalesOrder[]) : db()
      .prepare(`SELECT lines,total,created FROM orders WHERE state IN (${paidStates}) AND created>=? AND created<?`)
      .all<SalesOrder>(previousStart, start),
    db().prepare('SELECT sku,name FROM sku').all<{ sku: string; name: string }>(),
  ]);

  const productNames = new Map(products.map(product => [product.sku, product.name]));
  const ranked = new Map<string, ProductSale>();
  let units = 0;
  const addLines = (order: SalesOrder, target: Map<string, ProductSale>) => {
    const lines = JSON.parse(order.lines) as Line[];
    for (const line of lines) {
      const value = line.price * line.quantity - (line.discount ?? 0);
      const sale = target.get(line.sku) ?? {
        sku: line.sku, name: productNames.get(line.sku) ?? line.name ?? line.sku, units: 0, value: 0,
      };
      sale.units += line.quantity;
      sale.value += value;
      target.set(line.sku, sale);
      units += line.quantity;
    }
  };
  for (const order of currentOrders) addLines(order, ranked);

  const currentValue = currentOrders.reduce((sum, order) => sum + order.total, 0);
  const previousValue = previousOrders.reduce((sum, order) => sum + order.total, 0);
  const chartDays = period === 'all' ? 360 : Number(period);
  const chartStart = Math.max(windowStart, now - chartDays * 86400_000);
  const bucketDays = period === 'all' ? 30 : Math.max(1, Math.ceil((now - chartStart) / 30 / 86400_000));
  const bucketMs = bucketDays * 86400_000;
  const count = Math.min(30, Math.max(1, Math.ceil((now - chartStart) / bucketMs)));
  const points: SalePoint[] = [];
  for (let index = 0; index < count; index++) {
    const bucketStart = chartStart + index * bucketMs;
    points.push({ label: istDay(bucketStart), value: 0 });
  }
  for (const order of currentOrders) {
    if (order.created < chartStart) continue;
    const index = Math.min(points.length - 1, Math.floor((order.created - chartStart) / bucketMs));
    points[index].value += order.total;
  }
  const maxValue = Math.max(1, ...points.map(point => point.value));
  const topProducts = [...ranked.values()].sort((a, b) => b.units - a.units || b.value - a.value).slice(0, 10);
  const average = currentOrders.length ? Math.round(currentValue / currentOrders.length) : 0;
  const comparisonLabel = period === '7' ? 'vs prior 7 days' : period === '30' ? 'vs prior 30 days'
    : `vs prior ${duration ? Math.round(duration / 86400_000) + ' days' : 'period'}`;

  return <>
    <div className="admin-metrics">
      {[
        ['Paid orders', currentOrders.length.toLocaleString('en-IN'), previousStart === null ? null : previousOrders.length, currentOrders.length],
        ['Paid order value', rupees(currentValue), previousStart === null ? null : previousValue, currentValue],
        ['Average order value', rupees(average), previousStart === null ? null : previousOrders.length ? Math.round(previousValue / previousOrders.length) : 0, average],
        ['Units sold', units.toLocaleString('en-IN'), null, units],
      ].map(([name, value, previous, current]) => <div className="admin-card admin-sales-metric" key={String(name)}>
        <span>{name}</span><strong>{value}</strong>
        {previous !== null && <small>{comparison(Number(current), Number(previous), comparisonLabel)}</small>}
      </div>)}
    </div>
    <div className="admin-report-grid">
      <section className="admin-card admin-sales-chart">
        <h2>{period === 'all' ? 'Paid order value · last 360 days' : 'Paid order value'}</h2>
        <div className="admin-sales-bars" role="img" aria-label="Paid order value over the selected date range">
          {points.map((point, index) => <div className="admin-sales-bar" key={point.label + index} title={`${shortDay(point.label)} · ${rupees(point.value)}`}>
            <span style={{ height: `${Math.max(2, point.value / maxValue * 100)}%` }} />
          </div>)}
        </div>
        <div className="admin-sales-axis"><span>{shortDay(points[0].label)}</span><span>{shortDay(points.at(-1)!.label)}</span></div>
        {previousStart !== null && <p className="admin-sales-compare">{comparison(currentValue, previousValue, comparisonLabel)}</p>}
      </section>
      <section className="admin-card">
        <h2>Best-selling products</h2>
        {topProducts.length ? <div className="admin-sales-table-wrap"><table className="admin-sales-table">
          <thead><tr><th>Product</th><th>Units</th><th>Sales value</th></tr></thead>
          <tbody>{topProducts.map(product => <tr key={product.sku}>
            <td>{product.name}<small>{product.sku}</small></td><td>{product.units}</td><td>{rupees(product.value)}</td>
          </tr>)}</tbody>
        </table></div> : <p>No paid product sales in this period.</p>}
      </section>
    </div>
  </>;
}

export async function Settings() {
  const [fee, message] = await Promise.all([shippingFee(), deliveryMessage()]);
  return <div className="admin-report-grid">
    <section className="admin-card">
      <h2>Shipping and delivery</h2>
      <form action={updateShipping} className="commerce-form">
        <label>Flat shipping fee per order (₹, 0 for free shipping)
          <input name="fee" type="number" min="0" max="9999999.99" step="0.01" defaultValue={Number.isFinite(fee) ? fee / 100 : undefined} required />
        </label>
        <label>Checkout delivery message<input name="message" defaultValue={message} maxLength={180} required /></label>
        <button className="button">Save shipping settings</button>
      </form>
    </section>
    <section className="admin-card">
      <h2>Checkout readiness</h2>
      <p>Online payments · {paymentReady() ? 'Configured' : 'Setup pending'}</p>
      <p>Shipping fee · {Number.isFinite(fee) ? rupees(fee) : 'Setup pending'}</p>
    </section>
    <section className="admin-card">
      <h2>Email delivery</h2>
      <p>Resend · {commerceEmailConfigured() ? 'Configured' : 'Setup pending'}</p>
      <Link href="/admin/activity">Open email queue</Link>
    </section>
  </div>;
}

export async function Activity({ period }: { period: string }) {
  const [changes, notifications] = await Promise.all([
    db().prepare('SELECT * FROM staff_activity WHERE created>=? ORDER BY created DESC LIMIT 50').all<ActivityRow>(periodCutoff(period)),
    db().prepare(`SELECT notifications.order_id, notifications.kind, sent, due, reason FROM notifications
      LEFT JOIN notification_failures USING(order_id,kind)
      ORDER BY CASE WHEN sent IS NULL THEN 0 ELSE 1 END,due DESC LIMIT 50`)
      .all<{ order_id: string; kind: string; sent: number | null; due: number; reason: string | null }>(),
  ]);
  return <div className="admin-report-grid">
    <section className="admin-card">
      <h2>Staff changes</h2>
      {changes.length ? <ul className="admin-lines">{changes.map(row => <li key={row.id}>
        <span>{row.action} · {row.subject}</span><time>{date(row.created)}</time>
      </li>)}</ul> : <p>No staff changes recorded in this date range.</p>}
    </section>
    <section className="admin-card">
      <h2>Email queue</h2>
      <form action={maintain}><button className="button">Check reservations and retry emails</button></form>
      {notifications.length ? <ul className="admin-lines">{notifications.map(row => <li key={row.order_id + row.kind}>
        <Link href={'/admin/orders?q=' + row.order_id}>{label(row.kind)} · {row.order_id.slice(0, 8)}</Link>
        <span>{row.sent ? 'Sent · ' + date(row.sent) : row.reason ? 'Retry needed · ' + row.reason
          : row.due > Date.now() ? 'Scheduled · ' + date(row.due) : 'Queued'}</span>
      </li>)}</ul> : <p>No order emails in the queue.</p>}
    </section>
  </div>;
}
