import { cn } from '@/lib/cn';
import styles from './Button.module.css';

/*
  Renders a link when given `href`, otherwise a button.
  Variants: 'outline' (light, over photos), 'outlineDark' (on pale bands),
  'solid' (form submit), 'gold' (primary call to action).
  `arrow` adds a small arrow that slides on hover.
*/
export default function Button({
  href,
  variant = 'outline',
  arrow = false,
  className,
  children,
  ...props
}) {
  const classes = cn(styles.button, styles[variant], className);
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow ? (
        <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
