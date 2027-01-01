import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Contact Us';
const DESCRIPTION =
  'Talk to VIHI IT Solutions about your project. Email info@vihiitsolutions.com, call +94 72 444 4082, or send a message and we will reply within 24 hours.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/contactus',
});

const schema = [
  breadcrumbSchema([{ name: 'Contact', path: '/contactus' }]),
];

export default function ContactusLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
