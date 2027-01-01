import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Our Work: Software, Apps & Websites';
const DESCRIPTION =
  'Projects by VIHI IT Solutions: our own products, client platforms for insurance, tourism and banking, mobile apps, websites and 12 live demo sites.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/portfolio',
});

const schema = [
  breadcrumbSchema([{ name: 'Portfolio', path: '/portfolio' }]),
];

export default function PortfolioLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
