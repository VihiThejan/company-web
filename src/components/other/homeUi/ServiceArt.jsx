import React from 'react';
import { Box } from '@mui/material';
import ScreenFrame from '@/components/common/ScreenFrame';

/*
 * Artwork for the Technology, Marketing and Design cards on the home page,
 * made from screenshots of our own live work instead of stock photos.
 * Each screen sits at a fixed spot and fans out a little when the card is
 * hovered (see .service-art rules below).
 */
const layouts = {
  technology: [
    { src: '/images/products/pinthera.webp', alt: 'Pinthera website', left: '38%', top: '34%', width: '34%', rotate: -6 },
    { src: '/images/products/code-recap.webp', alt: 'Code Recap 2026 website', left: '63%', top: '40%', width: '34%', rotate: 5 },
    { src: '/images/products/unihub.webp', alt: 'UniHub platform', left: '48%', top: '20%', width: '40%', rotate: 0 },
  ],
  marketing: [
    { src: '/images/products/code-recap-card-squares.webp', alt: 'Code Recap story card showing a year of activity', left: '22%', top: '30%', width: '34%', rotate: -8, phone: true },
    { src: '/images/products/code-recap-card-month.webp', alt: 'Code Recap story card showing the busiest month', left: '52%', top: '22%', width: '34%', rotate: 6, phone: true },
  ],
  design: [
    { src: '/images/demos/salon.webp', alt: 'Salon demo website', left: '8%', top: '27%', width: '50%', rotate: -7 },
    { src: '/images/demos/restaurant.webp', alt: 'Restaurant demo website', left: '46%', top: '30%', width: '50%', rotate: 6 },
    { src: '/images/demos/tourism.webp', alt: 'Tourism demo website', left: '24%', top: '17%', width: '54%', rotate: 0 },
  ],
};

export default function ServiceArt({ kind }) {
  const items = layouts[kind] || [];
  return (
    <Box
      aria-hidden="true"
      className="service-art"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        background:
          'radial-gradient(120% 90% at 70% 100%, #2A2A2A 0%, #0B0B0B 55%, #000 100%)',
        '& .service-art-item': {
          position: 'absolute',
          transform: 'rotate(var(--r))',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        },
        '.hover-image-container:hover & .service-art-item': {
          transform: 'translateY(-10px) rotate(var(--r-hover))',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '& .service-art-item': { transition: 'none' },
        },
      }}
    >
      {items.map((item) => (
        <Box
          key={item.src}
          className="service-art-item"
          style={{
            left: item.left,
            top: item.top,
            width: item.phone ? `calc(${item.width} * 0.62)` : item.width,
            '--r': `${item.rotate}deg`,
            '--r-hover': `${item.rotate * 1.4}deg`,
          }}
        >
          <ScreenFrame
            src={item.src}
            alt={item.alt}
            dark
            variant={item.phone ? 'phone' : 'browser'}
            ratio={item.phone ? '9 / 16' : '16 / 10'}
          />
        </Box>
      ))}
    </Box>
  );
}
