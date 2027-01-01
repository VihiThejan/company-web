import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Careers';
const DESCRIPTION =
  'Join VIHI IT Solutions. See open roles, our remote-first culture, the hiring process and the Vihi Visionary Challenge internship programme.';

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/careers',
});

const schema = [
  breadcrumbSchema([{ name: 'Careers', path: '/careers' }]),
];

export default function CareersLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
