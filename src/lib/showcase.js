// Real company facts, products and live demo sites shown on the home page.
// Keep every line true: update it here when something changes.

export const SHOWCASE_URL = 'https://showcase.vihiitsolutions.com/';

// Figures as of January 2027.
export const COMPANY_FACTS = [
  { value: '2023', label: 'Started in Sri Lanka' },
  { value: '3', label: 'Languages across our products: English, Sinhala and Tamil' },
  { value: '6', label: 'Products of our own, 3 already public' },
  { value: '12', label: 'Live demo websites, one per industry' },
];

// Each demo is a working site for a made-up business.
export const DEMOS = [
  { slug: 'tourism', sector: 'Tourism and travel', business: 'Mistline Journeys', blurb: 'Scroll from the beach to the clouds, then draw your own route on a map.' },
  { slug: 'restaurant', sector: 'Restaurants and cafés', business: 'Twelve Curries', blurb: 'Build a rice and curry on a banana leaf, with price and heat as you go.' },
  { slug: 'realestate', sector: 'Property and apartments', business: 'Arden Residences', blurb: 'A 3D tower you can turn, with sunlight for any hour of the day.' },
  { slug: 'clinic', sector: 'Clinics and healthcare', business: 'Lumora Clinic', blurb: 'Book a doctor in three taps and get a queue number.' },
  { slug: 'shop', sector: 'Online shops', business: 'Warpline', blurb: 'Weave your own cloth on a live loom, then add it to a working cart.' },
  { slug: 'salon', sector: 'Salons and beauty', business: 'Velvet Hour', blurb: 'Try hair colours that ripple through the page, then build a visit.' },
  { slug: 'construction', sector: 'Construction and builders', business: 'Plumbline Builders', blurb: 'A 3D house builds itself from the blueprint up, with a cost estimate.' },
  { slug: 'education', sector: 'Schools and tuition', business: 'Kitefield Academy', blurb: 'Subject kites that follow your finger, a mini quiz and a timetable.' },
  { slug: 'auto', sector: 'Garages and vehicle care', business: 'Torque Bay', blurb: 'Scan a car to see inside it and price the repair.' },
  { slug: 'fitness', sector: 'Gyms and fitness', business: 'Loadbar', blurb: 'Load a barbell until it bends, then find a class.' },
  { slug: 'finance', sector: 'Finance and lending', business: 'Harbourline', blurb: 'Savings rise like the tide as you move the sliders.' },
  { slug: 'government', sector: 'Government and councils', business: 'Meridale City Council', blurb: 'A town you can tap, in English, Sinhala and Tamil.' },
].map((demo) => ({
  ...demo,
  url: `https://${demo.slug}.vihiitsolutions.com/`,
  image: `/images/demos/${demo.slug}.webp`,
}));

export const demoFor = (slug) => DEMOS.find((demo) => demo.slug === slug);

export const LIVE_PRODUCTS = [
  {
    name: 'UniHub',
    tagline: 'Learning and marketplace platform for Sri Lankan undergraduates',
    description:
      'Kuppi sessions, a student marketplace and boarding near campus, in English, Sinhala and Tamil.',
    url: 'https://unihub.lk/',
    host: 'unihub.lk',
    image: '/images/products/unihub.webp',
    status: 'Live',
  },
  {
    name: 'Code Recap 2026',
    tagline: 'A GitHub year in review',
    description:
      "Turns a developer's year into story cards and a short video they can share.",
    url: 'https://wrapped.vihiitsolutions.com/',
    host: 'wrapped.vihiitsolutions.com',
    image: '/images/products/code-recap.webp',
    status: 'Live',
  },
  {
    name: 'Pinthera',
    tagline: 'A private good-deeds diary',
    description:
      'A calm, encrypted diary inspired by the Buddhist pinpotha, in Sinhala, English and Tamil.',
    url: 'https://pinthera.vihiitsolutions.com/',
    host: 'pinthera.vihiitsolutions.com',
    image: '/images/products/pinthera.webp',
    status: 'Site live, app coming soon',
  },
];

export const UPCOMING_PRODUCTS = [
  {
    name: 'AdaptCRM',
    description: 'A multi-tenant CRM that adapts to each industry by configuration, not custom code.',
    status: 'In development',
  },
  {
    name: 'LaunchKit',
    description: 'A TypeScript SaaS starter kit (NestJS, Next.js, PostgreSQL) for launching products faster.',
    status: 'In development',
  },
  {
    name: 'Vihi Monitor',
    description: 'Server and deployment monitoring with email and Telegram alerts for the systems we run.',
    status: 'In-house tool',
  },
];
