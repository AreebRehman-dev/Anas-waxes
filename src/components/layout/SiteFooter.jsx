import Image from 'next/image';
import contactImage from '@/assets/images/contact.jpg';
import Logo from '@/components/ui/Logo';
import { emailHref, phoneHref, siteConfig } from '@/config/site';
import styles from './SiteFooter.module.css';

const LINKS = [
  { href: '/#about', label: 'About us' },
  { href: '/#waxes', label: 'Waxes' },
  { href: '/#oils', label: 'Oils' },
  { href: '#inquiry', label: 'Inquiry & quote' },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.media}>
        <Image
          src={contactImage}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className={`parallax-photo ${styles.image}`}
        />
        <div className={`container ${styles.mediaInner}`}>
          <p className={`reveal eyebrow ${styles.eyebrow}`}>Get in touch</p>
          <h2 className={`display reveal ${styles.title}`}>
            Contact <em>us</em>
          </h2>
        </div>
      </div>

      <div className={`container ${styles.body}`}>
        <dl className={`reveal ${styles.details}`}>
          <div className={styles.group}>
            <dt className={styles.label}>Phone</dt>
            <dd>
              <a className={`link-line ${styles.value} ${styles.phone}`} href={phoneHref}>
                {siteConfig.contact.phone}
              </a>
            </dd>
          </div>
          <div className={styles.group}>
            <dt className={styles.label}>Email</dt>
            <dd>
              <a className={`link-line ${styles.value} ${styles.email}`} href={emailHref}>
                {siteConfig.contact.email}
              </a>
            </dd>
          </div>
        </dl>

        <div className={`reveal ${styles.side}`}>
          <Logo size="lg" light />
          <p className={styles.blurb}>{siteConfig.description}</p>
          <nav aria-label="Footer">
            <ul className={styles.links}>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-line">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        <p>
          © {year} {siteConfig.brand}
        </p>
        <p>Quality you can trust.</p>
      </div>
    </footer>
  );
}
