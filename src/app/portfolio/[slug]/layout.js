import { projectData } from '@/lib/projectData';
import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';

// Build one static page per project at deploy time. Unknown slugs return a
// real 404, so search engines never index an empty "not found" page.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projectData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectData[slug];
  if (!project) return {};
  return pageMetadata({
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.shortDescription,
    path: `/portfolio/${slug}`,
  });
}

export default async function ProjectLayout({ children, params }) {
  const { slug } = await params;
  const project = projectData[slug];
  return (
    <>
      {project && (
        <JsonLd
          data={breadcrumbSchema([
            { name: 'Portfolio', path: '/portfolio' },
            { name: project.seoTitle || project.title, path: `/portfolio/${slug}` },
          ])}
        />
      )}
      {children}
    </>
  );
}
