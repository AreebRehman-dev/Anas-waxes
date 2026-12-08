'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';
import styles from './SiteHeader.module.css';

const NAV = [
  { href: '/#about', label: 'About' },
  { href: '/#products', label: 'Products' },
  { href: '#contact', label: 'Contact' },
];

/*
  Fixed bar along the top. `tone="light"` starts with white text over a
  photograph, `tone="dark"` starts with dark text over a pale band. Once the
  page scrolls it turns into a frosted bar either way.
*/
export default function SiteHeader({ tone = 'light' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);
  const onDark = tone === 'light' && !scrolled && !open;

  return (
    <header
      className={cn(
        styles.header,
        onDark ? styles.onDark : styles.onLight,
        (scrolled || open) && styles.scrolled,
        open && styles.open,
      )}
    >
      <div className={styles.bar}>
        <Link
          href="/"
          className={styles.home}
          aria-label={`${siteConfig.name} home page`}
          onClick={close}
        >
          <Logo priority light={onDark} />
        </Link>

        <p className={`display ${styles.brand}`}>{siteConfig.brand}</p>

        <nav className={styles.nav} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#inquiry" className={styles.cta}>
            Get a quote
          </a>
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={styles.menu} hidden={!open}>
        <ul>
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={`display ${styles.menuLink}`} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#inquiry" className={`display ${styles.menuLink}`} onClick={close}>
              Get a quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
