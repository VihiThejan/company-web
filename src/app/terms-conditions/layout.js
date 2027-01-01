import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Terms & Conditions';
const DESCRIPTION =
  'The terms that apply when you use the VIHI IT Solutions website and services.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/terms-conditions',
});

const schema = [
  breadcrumbSchema([{ name: 'Terms & conditions', path: '/terms-conditions' }]),
];

export default function TermsConditionsLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
