import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema, serviceSchema } from '@/lib/seo';

const TITLE = 'Software Development in Sri Lanka';
const DESCRIPTION =
  'Custom software development in Sri Lanka: web and mobile apps, cloud architecture, data engineering and AI integration that are reliable, scalable and secure.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/technology',
});

const schema = [
  breadcrumbSchema([{ name: 'Software development', path: '/technology' }]),
  serviceSchema({
    name: 'Software development & cloud services',
    description: DESCRIPTION,
    path: '/technology',
    serviceType: 'Software development',
    offers: ['Custom end-to-end software', 'Enterprise cloud architecture', 'Data engineering & business intelligence', 'AI/ML integration'],
  }),
];

export default function TechnologyLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
