import industriesData from '@/lib/industriesData';
import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

// Build one static page per industry at deploy time. Unknown slugs return a
// real 404, so search engines never index an empty "not found" page.
export const dynamicParams = false;

export function generateStaticParams() {
  return industriesData.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);
  if (!industry) return {};
  return pageMetadata({
    title: `IT Solutions for ${industry.title.replace(/\s*Services$/, '')}`,
    description: industry.seoDescription || industry.shortDescription,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryLayout({ children, params }) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);
  return (
    <>
      {industry && (
        <JsonLd
          data={breadcrumbSchema([
            { name: 'Industries', path: '/industries' },
            { name: industry.title.replace(/\s*Services$/, ''), path: `/industries/${slug}` },
          ])}
        />
      )}
      {children}
    </>
  );
}
