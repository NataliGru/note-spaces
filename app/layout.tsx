import type { Metadata } from 'next';
import { Geist, SN_Pro } from 'next/font/google';

import { cn } from '@/lib/utils';

import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const sn_pro = SN_Pro({
  variable: '--font-sn-pro-sans',
});

export const metadata: Metadata = {
  title: 'Note Spaces',
  description:
    'A portfolio demo of a Notion-inspired notes workspace with offline support, autosave, and simple, fast note organization.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={cn(
        'h-full',
        'antialiased',
        sn_pro.variable,
        'font-sans',
        geist.variable,
      )}
    >
      <body className='flex min-h-full flex-col'>{children}</body>
    </html>
  );
}
