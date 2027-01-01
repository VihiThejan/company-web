import React from 'react';
import { Box, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { brand, fonts } from '@/theme/theme';
import ScreenFrame from '@/components/common/ScreenFrame';
import { LIVE_PRODUCTS, UPCOMING_PRODUCTS } from '@/lib/showcase';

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

const Pill = ({ children, dark }) => (
  <Box
    component="span"
    sx={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.8,
      px: 1.4,
      py: 0.5,
      borderRadius: '999px',
      fontSize: '0.8rem',
      fontWeight: 600,
      bgcolor: dark ? '#1C1C1C' : brand.paper,
      color: dark ? brand.paper : brand.ink,
      border: `1px solid ${dark ? brand.lineDark : brand.line}`,
    }}
  >
    {children}
  </Box>
);

export default function ProductsSection() {
  return (
    <Box
      component="section"
      aria-labelledby="products-heading"
      sx={{
        bgcolor: brand.ink,
        color: brand.paper,
        borderRadius: { xs: '20px', md: '28px' },
        px: { xs: 2.5, md: 5, lg: 7 },
        py: { xs: 6, md: 9 },
        mb: 10,
      }}
    >
      <Typography
        id="products-heading"
        variant="h2"
        sx={{
          fontWeight: 800,
          fontStretch: fonts.displayStretch,
          fontSize: { xs: '2.1rem', md: '3rem' },
          letterSpacing: '-0.02em',
          color: brand.paper,
        }}
      >
        Products of our own
      </Typography>
      <Typography
        sx={{
          mt: 2,
          mb: { xs: 5, md: 7 },
          maxWidth: '56ch',
          fontSize: { xs: '1.05rem', md: '1.15rem' },
          fontWeight: 500,
          color: brand.ash,
        }}
      >
        We build and run products alongside client work. Three are live on the web today, and
        what we learn from them goes into every project we deliver.
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: { xs: 4, md: 3 },
        }}
      >
        {LIVE_PRODUCTS.map((product) => (
          <Box
            key={product.name}
            component="a"
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
              color: 'inherit',
              textDecoration: 'none',
              '& .product-shot': { transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' },
              '&:hover .product-shot, &:focus-visible .product-shot': { transform: 'translateY(-6px)' },
              '&:hover .product-link, &:focus-visible .product-link': { color: brand.paper },
              '@media (prefers-reduced-motion: reduce)': {
                '& .product-shot': { transition: 'none' },
              },
            }}
          >
            <Box className="product-shot">
              <ScreenFrame src={product.image} alt={`${product.name} home page`} dark ratio="1448 / 823" />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
                <Typography
                  component="h3"
                  sx={{ fontWeight: 800, fontStretch: fonts.displayStretch, fontSize: '1.5rem', color: brand.paper }}
                >
                  {product.name}
                </Typography>
                <Pill dark>
                  <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#4ADE80' }} />
                  {product.status}
                </Pill>
              </Box>
              <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: brand.paper, mb: 0.5 }}>
                {product.tagline}
              </Typography>
              <Typography sx={{ fontSize: '0.97rem', fontWeight: 400, lineHeight: 1.55, color: brand.ash }}>
                {product.description}
              </Typography>
              <Typography
                className="product-link"
                sx={{
                  mt: 1.5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  color: brand.ash,
                  transition: 'color 0.2s ease',
                }}
              >
                {product.host}
                <ArrowOutwardIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                <Box component="span" sx={visuallyHidden}> (opens in a new tab)</Box>
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          mt: { xs: 5, md: 7 },
          pt: { xs: 4, md: 5 },
          borderTop: `1px solid ${brand.lineDark}`,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 3,
        }}
      >
        {UPCOMING_PRODUCTS.map((product) => (
          <Box key={product.name}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
              <Typography
                component="h3"
                sx={{ fontWeight: 800, fontStretch: fonts.displayStretch, fontSize: '1.2rem', color: brand.paper }}
              >
                {product.name}
              </Typography>
              <Pill dark>{product.status}</Pill>
            </Box>
            <Typography sx={{ fontSize: '0.95rem', fontWeight: 400, lineHeight: 1.55, color: brand.ash }}>
              {product.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
