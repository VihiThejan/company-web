import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Our Team';
const DESCRIPTION =
  'Meet the people behind VIHI IT Solutions: our founder and the engineering, data, platform, marketing and operations leads who build your software.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/team',
});

const schema = [
  breadcrumbSchema([{ name: 'Our team', path: '/team' }]),
];

export default function TeamLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
