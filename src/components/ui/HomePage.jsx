'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Box, Typography, Grid } from '@mui/material';
import Link from 'next/link';
import CallIcon from '@mui/icons-material/Call';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { SHOWCASE_URL } from '@/lib/showcase';
import GridCard from '../other/homeUi/GridCard';
import Intro from '../other/homeUi/Intro';
import ServiceArt from '../other/homeUi/ServiceArt';
import ProductsSection from '../other/homeUi/ProductsSection';
import DemoGallery from '../other/homeUi/DemoGallery';
import CallToActionCards from '../other/homeUi/CallToActionCards';
import MomentumSection from '../other/homeUi/MomentumSection';
import { brand, fonts } from '@/theme/theme';

const pillButton = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  px: 3.5,
  py: 1.6,
  borderRadius: '999px',
  fontSize: '1rem',
  fontWeight: 600,
  whiteSpace: 'nowrap',
  transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
};

const HomePage = () => {
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4; // slow, cinematic
    }
  }, []);

  const ease = [0.22, 1, 0.36, 1];

  return (
    <Box sx={{ overflowX: 'hidden', position: 'relative' }}>
      {/* Hero: the logo's mark, filled with the studio at work */}
      <Box
        component="section"
        aria-label="Introduction"
        sx={{
          position: 'relative',
          minHeight: { xs: 'auto', lg: '100vh' },
          backgroundColor: brand.ink,
          color: brand.paper,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 7fr) minmax(0, 5fr)' },
          alignItems: 'center',
          columnGap: { lg: 6 },
          px: { xs: 3, md: 6, lg: 8 },
          pt: { xs: 14, md: 18, lg: 14 },
          pb: { xs: 8, md: 10, lg: 8 },
          overflow: 'hidden',
        }}
      >
        {/* The mark, used as a window onto the hero video */}
        <motion.div
          // Movement only, no fade: the hero is visible from the first paint,
          // which keeps Google's "largest contentful paint" fast.
          initial={reduceMotion ? false : { scale: 0.92, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: { xs: '72vw', md: '52vw', lg: '100%' },
              maxWidth: { xs: 420, md: 520, lg: 640 },
              aspectRatio: '620 / 593',
              backgroundColor: brand.paper,
              WebkitMaskImage: 'url(/brand/vihi-mark.svg)',
              maskImage: 'url(/brand/vihi-mark.svg)',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
            }}
          >
            <Box
              component="video"
              ref={videoRef}
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/home-img/home-hero-poster.webp"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'contrast(1.05) saturate(1.05)',
                display: 'block',
              }}
            >
              <source src="/videos/home-hero.mp4" type="video/mp4" />
            </Box>
          </Box>
        </motion.div>

        {/* Copy */}
        <Box sx={{ order: { lg: -1 }, mt: { xs: 6, lg: 0 }, maxWidth: 820 }}>
          <motion.div
            initial={reduceMotion ? false : { y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            <Typography
              variant="h1"
              sx={{
                color: brand.paper,
                fontSize: { xs: '2.35rem', sm: '2.8rem', md: '3.6rem', xl: '4.6rem' },
                fontWeight: 800,
                fontStretch: fonts.displayStretch,
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              Empowering businesses with intelligent digital solutions
            </Typography>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            <Typography
              sx={{
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                color: brand.ash,
                mt: { xs: 3, md: 4 },
                lineHeight: 1.6,
                maxWidth: '46ch',
              }}
            >
              A software company in Sri Lanka building intelligent, scalable
              websites, apps and cloud systems that redefine your digital
              success story.
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: { xs: 4, md: 5 } }}>
              <Box
                component={Link}
                href="/contactus"
                sx={{
                  ...pillButton,
                  backgroundColor: brand.paper,
                  color: brand.ink,
                  '&:hover': { backgroundColor: brand.stone },
                }}
              >
                <CallIcon sx={{ fontSize: 20 }} />
                Book a call
              </Box>
              <Box
                component={Link}
                href="/portfolio"
                sx={{
                  ...pillButton,
                  border: `1px solid ${brand.lineDark}`,
                  color: brand.paper,
                  '&:hover': { borderColor: brand.paper },
                }}
              >
                See our work
              </Box>
              <Box
                component="a"
                href={SHOWCASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  ...pillButton,
                  border: `1px solid ${brand.lineDark}`,
                  color: brand.paper,
                  '&:hover': { borderColor: brand.paper },
                }}
              >
                Try our live demos
                <ArrowOutwardIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
          </motion.div>
        </Box>
      </Box>

      <MomentumSection />

      {/* about us section */}
      <Box sx={{ flexGrow: 1, mx: { xs: 2, md: 4, lg: 8 }, mb: 10 }}>
        <Intro />
      </Box>

      {/* Services Grid */}
      <Box sx={{ flexGrow: 1, mx: { xs: 2, md: 4, lg: 8 }, mb: 10 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 12 }}>
            <GridCard
              title="Technology"
              subtitle="Custom software, web and mobile apps, cloud and DevOps, like UniHub, Code Recap and Pinthera."
              art={<ServiceArt kind="technology" />}
              LinkTo="/technology"
            />

          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <GridCard
              title="Marketing"
              subtitle="Data, dashboards and AI that turn numbers into stories people share."
              art={<ServiceArt kind="marketing" />}
              LinkTo="/marketing"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <GridCard
              title="Design"
              subtitle="UI and UX design for sites and apps people enjoy using."
              art={<ServiceArt kind="design" />}
              LinkTo="/design"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Our own products, with real screenshots */}
      <Box sx={{ flexGrow: 1, mx: { xs: 2, md: 4, lg: 8 } }}>
        <ProductsSection />
      </Box>

      {/* Twelve live demo sites, one per industry */}
      <Box sx={{ flexGrow: 1, mx: { xs: 2, md: 4, lg: 8 } }}>
        <DemoGallery />
      </Box>

      <Box sx={{ flexGrow: 1, mx: { xs: 2, md: 4, lg: 8 } }}>
        <CallToActionCards />
      </Box>
    </Box>
  );
};

export default HomePage;
