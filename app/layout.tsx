// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/storefront/header';
import Footer from '../components/storefront/layout/Footer';
import { CartProvider } from '../components/shared/providers/CartProvider';
import { ToastProvider } from '@/components/shared/ui/Toast'; // Adjust path as needed

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  // Updated production URL for Macshap
  metadataBase: new URL(
    process.env.NODE_ENV === 'production' 
      ? 'https://macshap.com' 
      : 'http://localhost:3000'
  ),
  
  // Updated title, description, and keywords for auto parts store
  title: 'Macshap - South Africa\'s Trusted Auto Parts Partner',
  description: 'Quality auto parts for all vehicle makes and models. Fast delivery nationwide, trusted by mechanics and drivers across South Africa.',
  keywords: ['auto parts', 'car parts', 'South Africa', 'vehicle parts', 'engine parts', 'brakes', 'drivetrain', 'mechanic supplies'],
  authors: [{ name: 'Macshap Auto Parts' }],
  
  // Updated OpenGraph metadata
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://macshap.com',
    title: 'Macshap - Quality Auto Parts for South African Vehicles',
    description: 'Trusted by mechanics, chosen by drivers. Find quality-tested auto parts with fast delivery across South Africa.',
    siteName: 'Macshap Auto Parts',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Macshap Auto Parts - South Africa\'s Trusted Auto Parts Store',
      },
    ],
  },
  
  // Updated Twitter metadata
  twitter: {
    card: 'summary_large_image',
    title: 'Macshap - South Africa\'s Trusted Auto Parts Partner',
    description: 'Quality auto parts. Fast delivery nationwide. Trusted by mechanics across South Africa.',
    images: ['/twitter-image.jpg'],
  },
  
  // SEO robots configuration (unchanged)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon?<generated>" type="image/<generated>" sizes="<generated>" />
        <link rel="apple-touch-icon" href="/apple-touch-icon?<generated>" type="image/<generated>" sizes="<generated>" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${inter.className} antialiased bg-gray-50`}>
        <ToastProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}