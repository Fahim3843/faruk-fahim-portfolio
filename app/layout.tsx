import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Faruk Fahim — Creative Technologist & Founder',
  description: 'Faruk Fahim builds considered digital experiences, intelligent systems and distinctive brand worlds.',
  metadataBase: new URL('https://farukfahim.com'),
  openGraph: { title: 'Faruk Fahim — Creative Technologist', description: 'Designing what endures.', type: 'website' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
