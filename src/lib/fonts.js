import { Fraunces, IBM_Plex_Mono, Manrope } from 'next/font/google';

// Headlines: a high-contrast variable serif with an optical-size axis.
const display = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT'],
  variable: '--font-display',
  display: 'swap',
});

// Body copy and UI.
const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

// Small labels, indices and specs.
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const fontVariables = [display, sans, mono].map((font) => font.variable).join(' ');
