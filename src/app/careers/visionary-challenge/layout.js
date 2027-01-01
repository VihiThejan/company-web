import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Vihi Visionary Challenge Internship';
const DESCRIPTION =
  "Pitch your product idea to VIHI IT Solutions any time of year. If your idea is strong, we'll offer you an internship to build it with our team.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/careers/visionary-challenge',
});

const schema = [
  breadcrumbSchema([{ name: 'Careers', path: '/careers' }, { name: 'Visionary Challenge', path: '/careers/visionary-challenge' }]),
];

export default function CareersVisionaryChallengeLayout({ children }) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
