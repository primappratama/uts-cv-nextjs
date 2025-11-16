// File: src/app/layout.js
// KITA KEMBALI PAKAI FONT INTER (BAWAAN NEXT.JS) YANG PASTI JALAN

import localFont from 'next/font/local'
import { Inter } from 'next/font/google'; // Ganti ke Inter
import './globals.css';

// Setel font Inter
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter', // Kita jadikan variabel
});

export const metadata = {
  title: 'Noah - Product Designer & Web Developer',
  description: 'Personal portfolio and curriculum vitae.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      {/* Kita terapkan variabel font-nya di <html>
        dan panggil 'antialiased' untuk kehalusan
      */}
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}