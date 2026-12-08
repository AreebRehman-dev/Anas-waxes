import Image from 'next/image';
import heroImage from '@/assets/images/hero.jpg';
import Button from '@/components/ui/Button';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className={styles.image}
      />
      <div className={styles.shade} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>Established 2009 · Pakistan</p>
        <h1 id="hero-title" className={`display ${styles.title}`}>
          Waxes &amp; <em>Oils.</em>
        </h1>
        <div className={styles.footer}>
          <p className={styles.sub}>One of the finest in Pakistan.</p>
          <div className={styles.actions}>
            <Button href="#products" variant="gold" arrow className={styles.cta}>
              Products
            </Button>
            <Button href="#inquiry" variant="outline">
              Request a quote
            </Button>
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Scroll to About us">
        <span className={styles.scrollLine} />
      </a>
    </section>
  );
}
