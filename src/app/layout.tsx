import type { Metadata } from 'next';

import '@/styles/globals.css';
import MainHeader from '@/components/main-header';
import MainFooter from '@/components/main-footer';

export const metadata: Metadata = {
  title: 'ΩΣΤ Directory',
  description: 'Search for ΩΣΤ members and see their family tree',
};

function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <body className='flex flex-col'>
        <MainHeader></MainHeader>
        {children}
        <MainFooter></MainFooter>
      </body>
    </html>
  );
}

export default RootLayout;
