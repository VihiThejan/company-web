import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Privacy Policy';
const DESCRIPTION =
  'How VIHI IT Solutions collects, uses, shares and protects your personal information, and the choices you have.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/privacy-policy',
});

const schema = [
  breadcrumbSchema([{ name: 'Privacy policy', path: '/privacy-policy' }]),
];

export default function PrivacyPolicyLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
