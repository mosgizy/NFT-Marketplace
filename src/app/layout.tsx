import type { Metadata } from 'next';
import { Space_Mono, Work_Sans } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import 'react-multi-carousel/lib/styles.css';
import Footer from '@/components/Footer';

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const workSans = Work_Sans({
  variable: '--font-work-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'NFT Marketplace',
  description: 'NFT Market Place',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} ${spaceMono.variable} antialiased`}>
        <Nav />
        <main className="text-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
