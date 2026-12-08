import '@/styles/store.css';
import '@/styles/marketplace.css';
import StoreShell from '@/components/store/StoreShell';
import { listCatalog } from '@/lib/catalog';
import { CONFIG } from '@/lib/config';

const DESCRIPTION =
  'Next-generation commerce: a modern multi-vendor marketplace for fashion, electronics, home & living, beauty, and everyday essentials from verified sellers.';

export const metadata = {
  metadataBase: new URL(CONFIG.siteUrl),
  title: { default: `${CONFIG.brandName} — Modern Multi-Vendor Marketplace`, template: `%s · ${CONFIG.brandName}` },
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: CONFIG.brandName,
    title: `${CONFIG.brandName} — Modern Multi-Vendor Marketplace`,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function StoreLayout({ children }) {
  const catalog = await listCatalog();
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
        />
      </head>
      <body>
        <StoreShell catalog={catalog}>{children}</StoreShell>
      </body>
    </html>
  );
}
