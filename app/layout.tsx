import type { Metadata } from 'next';
import { SN_Pro } from 'next/font/google';

import { MainLayout } from '@/components/layouts/mainLayout';
import { cn } from '@/lib';

import './globals.css';

const sn_pro = SN_Pro({
  variable: '--font-sn-pro-sans',
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Note Spaces',
  description:
    'A portfolio demo of a Notion-inspired notes workspace with offline support, autosave, and simple, fast note organization.',
};

// export const metadata: Metadata = {
//   title: {
//     template: '%s | Acme Dashboard',
//     default: 'Acme Dashboard',
//   },
//   description: 'The official Next.js Learn Dashboard built with App Router.',
//   metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={cn('h-full', 'antialiased', sn_pro.variable, 'font-sans')}
    >
      <body className='min-h-full'>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
