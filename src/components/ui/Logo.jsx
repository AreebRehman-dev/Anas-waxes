import Image from 'next/image';
import logo from '@/assets/images/logo.png';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';
import styles from './Logo.module.css';

/* `light` turns the black logo white, for dark backgrounds. */
export default function Logo({ size = 'sm', light = false, priority = false, className }) {
  return (
    <Image
      src={logo}
      alt={siteConfig.name}
      priority={priority}
      sizes="120px"
      className={cn(styles.logo, styles[size], light && styles.light, className)}
    />
  );
}
