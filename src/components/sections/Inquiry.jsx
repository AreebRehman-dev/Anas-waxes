import Image from 'next/image';
import inquiryImage from '@/assets/images/inquiry.jpg';
import InquiryForm from '@/components/forms/InquiryForm';
import { emailHref, phoneHref, siteConfig } from '@/config/site';
import styles from './Inquiry.module.css';

/* Pass `product` (a name) to start the message with a quote request for it. */
export default function Inquiry({ product }) {
  const initialMessage = product ? `I would like a quote for ${product}.\n\n` : '';

  return (
    <section className={styles.section} id="inquiry" aria-labelledby="inquiry-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <div className="reveal">
            <p className="eyebrow">Inquiry</p>
            <h2 id="inquiry-title" className={`display ${styles.title}`}>
              Inquiry &amp; <em>Quote</em>
            </h2>
          </div>

          <div className={`reveal-photo ${styles.media}`}>
            <Image
              src={inquiryImage}
              alt="Racks of wax slabs inside the Anas Waxes storage hall"
              fill
              sizes="(max-width: 899px) 100vw, 40vw"
              placeholder="blur"
              className={`parallax-photo ${styles.image}`}
            />
          </div>

          <ul className={`reveal ${styles.direct}`}>
            <li>
              <span className={styles.directLabel}>Phone</span>
              <a href={phoneHref} className="link-line">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <span className={styles.directLabel}>Email</span>
              <a href={emailHref} className="link-line">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className={`reveal ${styles.formWrap}`}>
          <InquiryForm initialMessage={initialMessage} />
        </div>
      </div>
    </section>
  );
}
