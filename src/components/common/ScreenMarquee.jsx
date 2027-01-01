import React from 'react';
import { Box } from '@mui/material';

const ALL = {
  unihub: '/images/products/unihub.webp',
  recap: '/images/products/code-recap.webp',
  pinthera: '/images/products/pinthera.webp',
  tourism: '/images/demos/tourism.webp',
  restaurant: '/images/demos/restaurant.webp',
  realestate: '/images/demos/realestate.webp',
  clinic: '/images/demos/clinic.webp',
  shop: '/images/demos/shop.webp',
  salon: '/images/demos/salon.webp',
  construction: '/images/demos/construction.webp',
  education: '/images/demos/education.webp',
  auto: '/images/demos/auto.webp',
  fitness: '/images/demos/fitness.webp',
  finance: '/images/demos/finance.webp',
  government: '/images/demos/government.webp',
};

/**
 * Page banner: two rows of screens from our own products and demo sites,
 * drifting in opposite directions. Fills its parent's height.
 */
export default function ScreenMarquee({
  top = ['unihub', 'tourism', 'recap', 'clinic', 'pinthera', 'shop'],
  bottom = ['restaurant', 'finance', 'salon', 'education', 'government', 'auto'],
  label = 'Screens from websites and apps we have built',
}) {
  const Row = ({ items, reverse }) => (
    <Box sx={{ overflow: 'hidden', height: '50%', display: 'flex', alignItems: 'center' }}>
      <Box
        className="marquee-track"
        sx={{
          display: 'flex',
          height: '86%',
          width: 'max-content',
          animation: `${reverse ? 'marqueeRight' : 'marqueeLeft'} ${reverse ? 70 : 60}s linear infinite`,
        }}
      >
        {[...items, ...items].map((key, i) => (
          <Box
            key={`${key}-${i}`}
            component="img"
            src={ALL[key]}
            alt=""
            loading={i < 4 ? 'eager' : 'lazy'}
            decoding="async"
            sx={{
              height: '100%',
              width: 'auto',
              aspectRatio: key === 'unihub' || key === 'recap' || key === 'pinthera' ? '1448 / 823' : '3 / 2',
              objectFit: 'cover',
              objectPosition: 'top',
              borderRadius: { xs: '8px', md: '12px' },
              mr: { xs: 1.2, md: 2 },
              border: '1px solid #2E2E2E',
            }}
          />
        ))}
      </Box>
    </Box>
  );

  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        width: '100%',
        height: '100%',
        bgcolor: '#000',
        py: { xs: 1, md: 1.5 },
        boxSizing: 'border-box',
        '@keyframes marqueeLeft': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        '@keyframes marqueeRight': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        '&:hover .marquee-track': { animationPlayState: 'paused' },
        '@media (prefers-reduced-motion: reduce)': { '& .marquee-track': { animation: 'none' } },
      }}
    >
      <Row items={top} />
      <Row items={bottom} reverse />
    </Box>
  );
}
