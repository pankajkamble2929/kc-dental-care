import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Cinzel_Decorative } from 'next/font/google';

import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
});

const cinzel = Cinzel_Decorative({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
});

export const metadata: Metadata = {
  title: 'KC Dental Care | Beyond Beautiful Smiles',
  description:
    'KC Dental Care in Taloja, Navi Mumbai. Discover quality dental care, advanced treatments and beautiful smiles.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${cinzel.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />

        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
