import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema, serviceSchema } from '@/lib/seo';

const TITLE = 'Software Testing Services in Sri Lanka';
const DESCRIPTION =
  'Software testing services in Sri Lanka: test automation, manual and functional testing, performance and load testing, and security and penetration testing.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/qa-services',
});

const schema = [
  breadcrumbSchema([{ name: 'QA & testing', path: '/qa-services' }]),
  serviceSchema({
    name: 'QA & software testing',
    description: DESCRIPTION,
    path: '/qa-services',
    serviceType: 'Software testing',
    offers: ['Test automation', 'Manual & functional testing', 'Performance & load testing', 'Security & penetration testing'],
  }),
];

export default function QaServicesLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
