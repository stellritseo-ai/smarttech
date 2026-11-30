import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { getSiteUrl } from '@/lib/site-url';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#061128',
};

export const metadata: Metadata = {
  title: {
    default: 'Smart Tech Shopping — Premium Custom Electronics & Hardware',
    template: '%s | Smart Tech Shopping',
  },
  description:
    'Discover innovative flagship smartphones, high-performance creator laptops, studio audio, and modern smart technology. Free Worldwide Express Shipping on orders over $99.',
  keywords: [
    'Smart Tech Shopping',
    'Flagship Smartphones',
    'MacBook Pro M3',
    'Sony Noise Cancelling',
    'Mirrorless Cameras',
    'Gaming Consoles',
  ],
  authors: [{ name: 'Smart Tech Shopping' }],
  metadataBase: new URL(getSiteUrl()),
  openGraph: {
    title: 'Smart Tech Shopping — Technology That Moves You Forward',
    description: 'Discover innovative technology, everyday essentials and smarter ways to live, work and play.',
    siteName: 'Smart Tech Shopping',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased overflow-x-clip selection:bg-brand-500 selection:text-white">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
