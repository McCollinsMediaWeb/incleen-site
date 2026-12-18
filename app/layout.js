import { Manrope, Tajawal } from 'next/font/google';
import './site.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata = { title: 'Incleen | Spray, wipe, done' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${tajawal.variable}`}>
      <body>{children}</body>
    </html>
  );
}
