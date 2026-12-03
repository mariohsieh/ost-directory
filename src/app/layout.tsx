import type { Metadata } from 'next';

import '@/styles/globals.css';
import MainFooter from '@/components/main-footer';

export const metadata: Metadata = {
  title: 'ΩΣΤ Directory',
  description: 'Search for ΩΣΤ members and see their family tree',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en'>
      <body className='flex flex-col'>
        {children}
        <MainFooter></MainFooter>
      </body>
    </html>
  );
}
