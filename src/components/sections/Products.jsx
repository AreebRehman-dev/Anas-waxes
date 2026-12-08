import ProductCard from '@/components/ui/ProductCard';
import { cn } from '@/lib/cn';
import styles from './Products.module.css';

/*
  A grid of product cards. `tone` picks the background ('cream' or 'paper');
  `notePlacement` puts the optional description beside the title in the
  section head ('below', the default) or as a tile after the last card
  ('inline', for when that row has free columns).
*/
export default function Products({
  id,
  title,
  shortTitle,
  note,
  items,
  tone = 'cream',
  notePlacement = 'below',
}) {
  const titleId = `${id}-title`;
  const count = `${items.length} ${items.length === 1 ? 'product' : 'products'}`;

  return (
    <section className={cn(styles.section, styles[tone])} id={id} aria-labelledby={titleId}>
      <div className="container">
        <div className={cn(styles.head, note && notePlacement === 'below' && styles.headSplit)}>
          <div className="reveal">
            <p className="eyebrow">{shortTitle ? `${shortTitle} · ${count}` : count}</p>
            <h2 id={titleId} className={`display ${styles.title}`}>
              {title}
            </h2>
          </div>
          {note && notePlacement === 'below' ? (
            <p className={cn('reveal', styles.note)}>{note}</p>
          ) : null}
        </div>

        <div className={styles.grid}>
          {items.map((item) => (
            <ProductCard key={item.slug} {...item} />
          ))}
          {note && notePlacement === 'inline' ? (
            <p className={cn('reveal', styles.note, styles.noteInline)}>{note}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
