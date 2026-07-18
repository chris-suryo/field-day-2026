import type { Metadata, Viewport } from 'next';
import { Anton, Bebas_Neue, Inter } from 'next/font/google';
import './globals.css';

// Design 3b: Bebas Neue for names/labels, Anton for scoreboard numbers, Inter for UI.
const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas', display: 'swap' });
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: "Field Day '26",
  description: 'Live scoring for Field Day 2026 — Danehy Park, Cambridge MA.',
};

export const viewport: Viewport = {
  themeColor: '#16130F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
