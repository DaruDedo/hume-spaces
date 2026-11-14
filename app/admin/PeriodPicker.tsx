'use client';

import { savePeriod } from './actions';
import { periods } from './periods';
import type { Query } from './views';

export default function PeriodPicker({ panel, period, query }: {
  panel: string; period: string; query: Query;
}) {
  return <form action={savePeriod} className="admin-period">
    <input type="hidden" name="panel" value={panel} />
    {(['q', 'status', 'sort', 'detail'] as const).map(key => query[key] &&
      <input key={key} type="hidden" name={key} value={query[key]} />)}
    <label><span>Date range</span>
      <select key={period} name="period" defaultValue={period} onChange={event => event.currentTarget.form?.requestSubmit()}>
        {periods.map(([value, title]) => <option key={value} value={value}>{title}</option>)}
      </select>
    </label>
  </form>;
}
