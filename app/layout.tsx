import type { Metadata } from 'next';
import { Navbar, Footer } from '@/components';
import { FloatingWhatsAppButton } from '@/components/WhatsAppButton';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'StreetWear | Moda Urbana',
    template: '%s | StreetWear',
  },
  description:
    'Tu destino de moda urbana. Camisetas, buzos, jeans, joggers y tenis con el mejor estilo streetwear.',
  keywords: [
    'streetwear',
    'moda urbana',
    'ropa',
    'camisetas',
    'buzos',
    'jeans',
    'joggers',
    'tenis',
    'Colombia',
    'Medellín',
  ],
  authors: [{ name: 'StreetWear' }],
  creator: 'StreetWear',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://streetwear.vercel.app',
    siteName: 'StreetWear',
    title: 'StreetWear | Moda Urbana',
    description: 'Tu destino de moda urbana con el mejor estilo streetwear.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'StreetWear - Moda Urbana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StreetWear | Moda Urbana',
    description: 'Tu destino de moda urbana con el mejor estilo streetwear.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className="bg-dark-950 text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16 md:pt-20">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
