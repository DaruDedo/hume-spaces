import styles from './CatalogueCount.module.css';

export default function CatalogueCount({ category, count, total, live }: {
  category: 'oil' | 'equipment' | 'concept';
  count: number;
  total?: number;
  live?: boolean;
}) {
  const partial = total !== undefined && count < total;
  const singular = (partial ? total : count) === 1;
  const noun = { oil: 'fragrance oil', equipment: 'diffuser', concept: 'fragrance concept' }[category];
  const label = singular ? noun : noun + 's';

  return <p className={styles.count} role={live ? 'status' : undefined} data-catalogue-count={category}>
    {partial ? <>Showing <strong>{count}</strong> of <strong>{total}</strong> {label}</> : <><strong>{count}</strong> {label}</>}
  </p>;
}
