import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Digital Marketing: SEO, Social Media, Video & Ads",
  description:
    "SEO, social media content, promo videos, and Google and Meta ads with clear reporting, from the team that builds your website.",
  path: '/marketing',
});

export default function MarketingLayout({ children }) {
  return children;
}
