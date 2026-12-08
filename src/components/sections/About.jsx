import Image from 'next/image';
import aboutImage from '@/assets/images/about.jpg';
import Logo from '@/components/ui/Logo';
import styles from './About.module.css';

const STATS = [
  { value: 'All variety', label: 'you can think of' },
  { value: 'EST. 2009', label: '17 Years of trust' },
];

export default function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={`reveal ${styles.text}`}>
            <p className="eyebrow">Who we are</p>
            <h2 id="about-title" className={`display ${styles.title}`}>
              About <em>Us</em>
            </h2>
            <div className={styles.copy}>
              <p className={styles.welcome}>Welcome to Anas Waxes</p>
              <p>
                At Anas Waxes, we are committed to providing high quality waxes and oils that meet
                the needs of our customers and businesses. We focus on delivering reliable products,
                consistent quality, and professional service.
              </p>
              <p>
                With a wide range of waxes and oils for different applications, we strive to make it
                easy for our customers to find the right products for their needs.
              </p>
              <p>
                At Anas Waxes, quality, reliability, and customer satisfaction are at the heart of
                everything we do.
              </p>
              <p className={styles.signoff}>Anas Waxes Quality You Can Trust.</p>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={`reveal-photo ${styles.media}`}>
              <Image
                src={aboutImage}
                alt="Drums and sacks of wax stacked inside the Anas Waxes warehouse"
                fill
                sizes="(max-width: 899px) 100vw, 45vw"
                placeholder="blur"
                className={`parallax-photo ${styles.image}`}
              />
            </div>
            <div className={`reveal ${styles.badge}`} aria-hidden="true">
              <span className={styles.badgeLabel}>Since</span>
              <span className={`display ${styles.badgeYear}`}>2009</span>
            </div>
          </div>
        </div>

        <ul className={styles.stats}>
          <li className={`reveal ${styles.stat} ${styles.logoStat}`}>
            <Logo size="lg" light />
          </li>
          {STATS.map((stat) => (
            <li key={stat.value} className={`reveal ${styles.stat}`}>
              <p className={`display ${styles.statValue}`}>{stat.value}</p>
              <p className={styles.statLabel}>{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
