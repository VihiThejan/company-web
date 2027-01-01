'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Box, Button, Grid, Typography, useMediaQuery } from '@mui/material';

import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AppsIcon from '@mui/icons-material/Apps';
import LanguageIcon from '@mui/icons-material/Language';
import theme, { brand, fonts } from '@/theme/theme';
import Link from 'next/link';
import { COMPANY_FACTS } from '@/lib/showcase';

const stats = [
  { icon: <CalendarMonthIcon sx={{ fontSize: 28, color: brand.ink }} />, fact: COMPANY_FACTS[0] },
  { icon: <PeopleAltIcon sx={{ fontSize: 32, color: brand.ink }} />, fact: COMPANY_FACTS[1] },
  { icon: <AppsIcon sx={{ fontSize: 30, color: brand.ink }} />, fact: COMPANY_FACTS[2] },
  { icon: <LanguageIcon sx={{ fontSize: 30, color: brand.ink }} />, fact: COMPANY_FACTS[3] },
];

// Three columns of our demo sites drifting past, as the "who we are" picture.
const wallColumns = [
  ['tourism', 'clinic', 'shop', 'fitness'],
  ['restaurant', 'education', 'finance', 'auto'],
  ['salon', 'government', 'realestate', 'construction'],
];

const ScreenWall = () => (
  <Box
    aria-hidden="true"
    sx={{
      position: 'absolute',
      inset: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      alignItems: 'start',
      gap: { xs: 1.2, md: 2 },
      px: { xs: 1.2, md: 2 },
      background: brand.ink,
      transform: 'rotate(-6deg) scale(1.25)',
      '@keyframes wallUp': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-50%)' } },
      '@keyframes wallDown': { from: { transform: 'translateY(-50%)' }, to: { transform: 'translateY(0)' } },
      '& .wall-col': { display: 'flex', flexDirection: 'column' },
      '& .wall-col:nth-of-type(odd)': { animation: 'wallUp 38s linear infinite' },
      '& .wall-col:nth-of-type(even)': { animation: 'wallDown 44s linear infinite' },
      '@media (prefers-reduced-motion: reduce)': { '& .wall-col': { animation: 'none !important' } },
    }}
  >
    {wallColumns.map((col, i) => (
      <Box className="wall-col" key={i}>
        {[...col, ...col].map((slug, j) => (
          <Box
            key={`${slug}-${j}`}
            component="img"
            src={`/images/demos/${slug}.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
            sx={{ display: 'block', width: '100%', height: 'auto', mb: { xs: 1.2, md: 2 }, borderRadius: { xs: '8px', md: '12px' } }}
          />
        ))}
      </Box>
    ))}
  </Box>
);

const AnimatedNumber = ({ targetValue, suffix = '' }) => {
  // Start at the real value so the page HTML (what search engines and
  // no-JavaScript visitors see) shows the real figure, not "0". The count-up runs
  // once, when the number scrolls into view.
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(targetValue);

  useEffect(() => {
    if (!inView || reduceMotion || targetValue >= 1000) return undefined;
    let start = 0;
    const duration = 1500; // total time (ms)
    const incrementTime = 20; // frame time
    const totalFrames = duration / incrementTime;
    const increment = targetValue / totalFrames;

    const counter = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        start = targetValue;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, incrementTime);

    return () => clearInterval(counter);
  }, [inView, reduceMotion, targetValue]);

  return (
    <Typography
      ref={ref}
      component="p"
      variant="h3"
      sx={{
        fontWeight: 800,
        fontStretch: fonts.displayStretch,
        fontSize: { xs: '2.2rem', md: '2.8rem' },
        lineHeight: 1,
        mb: 1,
        color: brand.ink,
      }}
    >
      {count}
      {suffix}
    </Typography>
  );
};


const Intro = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        background: theme.palette.secondary.light,
        maxWidth: '1200px',
        minWidth: '100%',
        px: { xs: 2, md: 2 },
        my: { xs: 4, md: 8 },

      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: brand.ink,
          fontWeight: 800,
          mb: 2,
          fontSize: { xs: '2.2rem', md: '3rem' },
        }}
      >
        Who we are
      </Typography>
      <Typography
        variant="body1"
        sx={{
          mb: { xs: 4, md: 6 },
          color: brand.steel,
          fontSize: { xs: '1.05rem', md: '1.15rem' },
          maxWidth: '52ch',
        }}
      >
        A team of five in Sri Lanka, building custom software, web and mobile
        apps and cloud systems since 2023. We build it, put it live and stay
        to support it.
      </Typography>

      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              className="hover-image-container"
              sx={{
                position: 'relative',
                width: '100%',
                height: { xs: 260, md: '450px' },
                borderRadius: '20px',
                overflow: 'hidden',
                bgcolor: brand.ink,
              }}
            >
              <ScreenWall />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ height: '100%' }}>
            <Grid container spacing={2}>
              {stats.map((stat, idx) => (
                <Grid size={{ xs: 12, md: 6 }} sx={{ width: '100%' }} key={idx}>
                  <Box
                    className="hover-lift-shadow"
                    sx={{
                      borderRadius: '16px',
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 2,
                      height: { xs: 'auto', md: 205 },
                      width: '100%',
                      bgcolor: brand.stone,
                      border: `1px solid ${brand.stone}`,
                    }}
                  >
                    {stat.icon}
                    <Box>
                      <AnimatedNumber targetValue={Number(stat.fact.value)} />
                      <Typography variant="body1" sx={{ color: brand.steel, fontSize: '1.05rem', fontWeight: 600 }}>
                        {stat.fact.label}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Box
              sx={{
                mt: { xs: 5, lg: 5 },
                display: 'flex',
                justifyContent: { xs: 'center', md: 'flex-start' },
                alignItems: 'center',
              }}
            >
              <Button
                variant="outlined"
                component={Link}
                href="/aboutus"
                className="hover-btn"
                // onClick={handleNavClick}
                sx={{
                  color: brand.ink,
                  border: `1px solid ${brand.ink}`,
                  borderRadius: '999px',
                  padding: '10px 25px',
                  fontWeight: 600,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    backgroundColor: brand.ink,
                    color: brand.paper,
                    border: `1px solid ${brand.ink}`,
                  },
                }}
              >
                More about us
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>

    </Box>
  );
};

export default Intro;
