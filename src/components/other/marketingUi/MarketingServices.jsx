'use client';

import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import ServiceVisual from '@/components/common/ServiceVisual';

const services = [
  {
    title: 'SEO & Website Performance',
    description: 'Help customers find you on Google. We fix the technical side of your site, write pages around what people actually search for, and make every page fast on a phone.',
    highlightTitle: 'Key highlights',
    highlights: [
      'Keyword research and on-page SEO',
      'Technical SEO: speed, sitemaps and structured data',
      'Google Search Console and Business Profile setup',
      'Local search for Sri Lankan businesses'
    ],
    footerTitle: 'Value delivered',
    footerItems: [
      'More visitors from search',
      'Faster pages that keep people',
      'A site Google can read'
    ],
    visual: 'seo',
  },
  {
    title: 'Social Media Content',
    description: 'Posts people stop scrolling for. We plan, design and schedule content for Facebook, Instagram, LinkedIn and TikTok that matches your brand and brings people back to your site.',
    highlightTitle: 'What we offer',
    highlights: [
      'Monthly content plans and calendars',
      'Post, carousel and story design',
      'Captions in English, Sinhala and Tamil',
      'Festive and campaign creatives'
    ],
    footerTitle: 'Benefits',
    footerItems: [
      'A consistent brand voice',
      'More reach and engagement',
      'Content ready before the date'
    ],
    visual: 'social',
  },
  {
    title: 'Video & Motion',
    description: 'Short videos that explain what you do in seconds. We make promo videos, product demos and reels, like the launch video for our own Code Recap 2026.',
    highlightTitle: 'Our services include',
    highlights: [
      'Product and app promo videos',
      'Screen-recorded demos and walkthroughs',
      'Reels and shorts for social media',
      'Motion graphics, music and voice-over'
    ],
    footerTitle: 'Outcome',
    footerItems: [
      'Clear, shareable stories',
      'Videos sized for every platform',
      'A product people understand fast'
    ],
    visual: 'video',
  },
  {
    title: 'Digital Ads & Analytics',
    description: 'Spend your ad budget where it works. We set up and run Google and Meta ad campaigns, track every enquiry and sale, and report the results in plain numbers.',
    highlightTitle: 'Our capabilities',
    highlights: [
      'Google Ads and Meta (Facebook, Instagram) ads',
      'Google Analytics and conversion tracking',
      'Landing pages built for each campaign',
      'Monthly reports you can act on'
    ],
    footerTitle: 'Results',
    footerItems: [
      'Lower cost per enquiry',
      'Clear return on ad spend',
      'Decisions based on data'
    ],
    visual: 'ads',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function MarketingServices() {
  return (
    <Box
      component={motion.div}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      sx={{
        width: '100%',
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Grid container sx={{ width: '100%' }}>
        {services.map((service, index) => {
          return (
            <Grid
              size={{ xs: 12, md: 12 }}
              key={index}
              component={motion.div}
              variants={itemVariants}
              className="hover-lift-shadow"
              sx={{
                display: 'flex',
                flexDirection: {
                  xs: 'column',
                  md: index % 2 === 1 ? 'row' : 'row-reverse',
                },
                alignItems: 'center',
                justifyContent: 'space-between',
                p: { xs: 2.5, sm: 4, md: 8 },
                borderRadius: 4,
                transition: 'all 0.3s ease',
                mb: 4,
              }}
            >
              {/* Image */}
              <Box
                className="hover-image-container"
                sx={{
                  width: { xs: '100%', sm: '95%', md: '100%' },
                  height: { xs: 240, sm: 300, md: 450 },
                  borderRadius: 4,
                  overflow: 'hidden',
                  flex: 1,
                  boxShadow: 'none',
                }}
              >
                {service.visual ? (
                  <ServiceVisual kind={service.visual} label={service.title} />
                ) : (
                <Box
                  component="img"
                  className="hover-image"
                  src={service.image}
                  alt={service.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                )}
              </Box>

              {/* Text Section */}
              <Box
                sx={{
                  width: { xs: '100%', md: '100%' },
                  textAlign: 'left',
                  mt: { xs: 3, md: 0 },
                  mb: { xs: 2, md: 0 },
                  flex: 1.2,
                  pl: index % 2 === 1 ? { md: 8 } : 0,
                  pr: index % 2 === 0 ? { md: 8 } : 0,
                }}
              >
                <Box sx={{ p: { xs: 1, sm: 2, md: 0 } }}>
                  <Typography
                    component="h2"
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.6rem' },
                      mb: 2,
                      color: '#1a1a1a',
                      letterSpacing: '-0.5px',
                    }}
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.95rem', md: '1.15rem' },
                      color: '#555',
                      lineHeight: 1.7,
                      mb: 4,
                      maxWidth: '95%',
                      textAlign: 'justify'
                    }}
                  >
                    {service.description}
                  </Typography>

                  {/* Highlights */}
                  <Box sx={{ mb: 4 }}>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: '1rem', md: '1.1rem' },
                        mb: 2,
                        color: '#1a1a1a',
                      }}
                    >
                      {service.highlightTitle}
                    </Typography>
                    {service.highlights.map((highlight, hIndex) => (
                      <Box
                        key={hIndex}
                        sx={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          mb: 1.5,
                        }}
                      >
                        <Typography
                          sx={{
                            color: '#000',
                            fontWeight: 'bold',
                            mr: 1.5,
                            fontSize: '1.2rem',
                            lineHeight: 1,
                          }}
                        >
                          •
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: { xs: '0.9rem', md: '1.05rem' },
                            color: '#333',
                            fontWeight: 500,
                          }}
                        >
                          {highlight}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* Footer Section (Outcome/Value) */}
                  <Box
                    sx={{
                      backgroundColor: '#F1F1EF',
                      p: { xs: 3, md: 4 },
                      borderRadius: 3,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        mb: 2,
                        color: '#1a1a1a',
                      }}
                    >
                      {service.footerTitle}
                    </Typography>
                    <Grid container spacing={2}>
                      {service.footerItems.map((item, iIndex) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={iIndex}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box
                              sx={{
                                width: 18,
                                height: 18,
                                borderRadius: '50%',
                                backgroundColor: '#000',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1.2,
                              }}
                            >
                              <Typography
                                sx={{
                                  color: '#fff',
                                  fontWeight: 'bold',
                                  fontSize: '0.75rem',
                                }}
                              >
                                ✔
                              </Typography>
                            </Box>
                            <Typography
                              sx={{
                                fontSize: { xs: '0.9rem', md: '1rem' },
                                color: '#444',
                                fontWeight: 600,
                              }}
                            >
                              {item}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
