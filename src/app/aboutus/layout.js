import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'About Us';
const DESCRIPTION =
  'Founded in Sri Lanka in 2023, VIHI IT Solutions is a team of engineers, designers and strategists building powerful, practical software.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/aboutus',
});

const schema = [
  breadcrumbSchema([{ name: 'About us', path: '/aboutus' }]),
];

export default function AboutusLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
