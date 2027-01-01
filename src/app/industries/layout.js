import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Industries We Serve';
const DESCRIPTION =
  'Secure, compliant digital solutions for finance, tourism and government, built around the challenges of each sector.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/industries',
});

const schema = [
  breadcrumbSchema([{ name: 'Industries', path: '/industries' }]),
];

export default function IndustriesLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
