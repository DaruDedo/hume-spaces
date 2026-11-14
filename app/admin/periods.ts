export const periods = [
  ['1', 'Last 24 hours'], ['2', 'Last 2 days'], ['3', 'Last 3 days'],
  ['5', 'Last 5 days'], ['7', 'Last 7 days'], ['10', 'Last 10 days'], ['15', 'Last 15 days'],
  ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['all', 'All time'],
] as const;

export const periodCookie = 'hume_admin_period';
export const validPeriod = (value: unknown) => periods.some(([period]) => period === value);
export const periodCutoff = (period: string, now = Date.now()) =>
  period === 'all' ? 0 : now - Number(period) * 86400000;
