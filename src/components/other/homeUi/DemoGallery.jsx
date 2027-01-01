import React from 'react';
import { Box, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { brand, fonts } from '@/theme/theme';
import { DEMOS, SHOWCASE_URL } from '@/lib/showcase';

// Hidden on screen but read by screen readers.
const visuallyHidden = {
  border: 0,
  clip: 'rect(0 0 0 0)',
  height: '1px',
  margin: '-1px',
  overflow: 'hidden',
  padding: 0,
  position: 'absolute',
  whiteSpace: 'nowrap',
  width: '1px',
};


/**
 * Twelve working demo websites, one per industry, each on its own
 * subdomain. Every business on them is made up.
 */
export default function DemoGallery({ limit, headingLevel = 'h2' }) {
  const demos = limit ? DEMOS.slice(0, limit) : DEMOS;

  return (
    <Box component="section" aria-labelledby="demos-heading" sx={{ mb: 10 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'flex-end' },
          gap: 3,
          mb: { xs: 4, md: 5 },
        }}
      >
        <Box>
          <Typography
            id="demos-heading"
            variant={headingLevel}
            sx={{
              fontWeight: 800,
              fontStretch: fonts.displayStretch,
              fontSize: { xs: '2.2rem', md: '3rem' },
              letterSpacing: '-0.02em',
              color: brand.ink,
              mb: 2,
            }}
          >
            Areas of expertise
          </Typography>
          <Typography
            sx={{
              maxWidth: '56ch',
              color: brand.steel,
              fontSize: { xs: '1.05rem', md: '1.15rem' },
              fontWeight: 500,
            }}
          >
            We built a working demo website for twelve industries. Open any of them and try it:
            book, order, build and explore the way your customers would.
          </Typography>
        </Box>
        <Box
          component="a"
          href={SHOWCASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 3.5,
            py: 1.6,
            flexShrink: 0,
            borderRadius: '999px',
            bgcolor: brand.ink,
            color: brand.paper,
            fontSize: '1rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            textDecoration: 'none',
            transition: 'background-color 0.2s ease',
            '&:hover': { bgcolor: brand.inkSoft },
          }}
        >
          See all {DEMOS.length} demos
          <ArrowOutwardIcon sx={{ fontSize: 18 }} />
        </Box>
      </Box>

      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(3, minmax(0, 1fr))',
            xl: 'repeat(4, minmax(0, 1fr))',
          },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {demos.map((demo) => (
          <Box component="li" key={demo.slug}>
            <Box
              component="a"
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'block',
                height: '100%',
                borderRadius: '18px',
                overflow: 'hidden',
                bgcolor: brand.stone,
                border: `1px solid ${brand.stone}`,
                color: 'inherit',
                textDecoration: 'none',
                transition: 'border-color 0.25s ease, transform 0.35s ease',
                '& img': { transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)' },
                '&:hover, &:focus-visible': { borderColor: brand.ink, transform: 'translateY(-3px)' },
                '&:hover img, &:focus-visible img': { transform: 'scale(1.04)' },
                '@media (prefers-reduced-motion: reduce)': {
                  transition: 'none',
                  '& img': { transition: 'none' },
                  '&:hover, &:focus-visible': { transform: 'none' },
                  '&:hover img, &:focus-visible img': { transform: 'none' },
                },
              }}
            >
              <Box sx={{ overflow: 'hidden', aspectRatio: '3 / 2', bgcolor: brand.line }}>
                <Box
                  component="img"
                  src={demo.image}
                  alt={`${demo.business} demo website`}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                  sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <Box sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 800, fontStretch: fonts.displayStretch, fontSize: '1.1rem', color: brand.ink }}
                  >
                    {demo.sector}
                  </Typography>
                  <ArrowOutwardIcon sx={{ fontSize: 18, color: brand.ink }} aria-hidden="true" />
                </Box>
                <Typography sx={{ mt: 0.3, fontSize: '0.85rem', fontWeight: 600, color: brand.steel }}>
                  {demo.business}
                  <Box component="span" sx={visuallyHidden}> (demo website, opens in a new tab)</Box>
                </Typography>
                <Typography sx={{ mt: 1, fontSize: '0.92rem', fontWeight: 400, lineHeight: 1.5, color: brand.steel }}>
                  {demo.blurb}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Typography sx={{ mt: 2.5, fontSize: '0.85rem', fontWeight: 400, color: brand.steel }}>
        Every business on these demo sites is made up, and their forms send nothing.
      </Typography>
    </Box>
  );
}
