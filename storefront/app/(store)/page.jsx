import StoreHome from '@/components/store/StoreHome';
import { CONFIG } from '@/lib/config';

export const revalidate = 60;

export default function HomePage() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: CONFIG.brandName,
    url: CONFIG.siteUrl,
    description: CONFIG.tagline,
    ...(CONFIG.email ? { email: CONFIG.email } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, '\\u003c') }} />
      <StoreHome />
    </>
  );
}
