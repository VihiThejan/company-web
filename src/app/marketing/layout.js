import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema, serviceSchema } from '@/lib/seo';

const TITLE = 'SEO & Digital Marketing in Sri Lanka';
const DESCRIPTION =
  'SEO, social media content, promo videos, and Google and Meta ads for businesses in Sri Lanka, with clear reporting from the team that builds your website.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/marketing',
});

const schema = [
  breadcrumbSchema([{ name: 'Digital marketing', path: '/marketing' }]),
  serviceSchema({
    name: 'Digital marketing services',
    description: DESCRIPTION,
    path: '/marketing',
    serviceType: 'Digital marketing',
    offers: ['SEO & website performance', 'Social media content', 'Video & motion', 'Digital ads & analytics'],
  }),
];

export default function MarketingLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
