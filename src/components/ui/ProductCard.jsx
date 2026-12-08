import Image from 'next/image';
import Link from 'next/link';
import { productHref } from '@/lib/products';
import styles from './ProductCard.module.css';

/* Whole card links to the product page. The second line shows packaging. */
export default function ProductCard({ slug, name, image, specs }) {
  const packaging = specs.find((spec) => spec.label === 'Packaging')?.value;

  return (
    <Link href={productHref(slug)} className={`reveal ${styles.card}`}>
      <div className={styles.media}>
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 599px) 50vw, (max-width: 899px) 33vw, (max-width: 1199px) 25vw, 18vw"
            className={styles.image}
          />
        ) : null}
        <span className={styles.go} aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>
          <span className="link-line">{name}</span>
        </h3>
        {packaging ? <p className={styles.meta}>{packaging}</p> : null}
      </div>
    </Link>
  );
}
