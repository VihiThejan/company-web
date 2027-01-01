import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema, serviceSchema } from '@/lib/seo';

const TITLE = 'Web, UI/UX & Brand Design in Sri Lanka';
const DESCRIPTION =
  'Website, UI/UX and brand design in Sri Lanka: research-led interfaces, brand identity, web and mobile design, and prototypes people enjoy using.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/design',
});

const schema = [
  breadcrumbSchema([{ name: 'Design', path: '/design' }]),
  serviceSchema({
    name: 'UI/UX & brand design',
    description: DESCRIPTION,
    path: '/design',
    serviceType: 'Design',
    offers: ['UI/UX design', 'Brand identity', 'Web & mobile design', 'Prototyping & wireframing'],
  }),
];

export default function DesignLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
