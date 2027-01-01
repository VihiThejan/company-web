import React from 'react';
import { Box } from '@mui/material';

/**
 * A screenshot in a simple browser (or phone) frame.
 * The image keeps its own resolution, so it stays sharp at any screen density.
 */
export default function ScreenFrame({
  src,
  alt,
  ratio = '16 / 9',
  variant = 'browser',
  dark = false,
  loading = 'lazy',
  sx,
}) {
  const bar = dark ? '#1C1C1C' : '#F1F1EF';
  const dot = dark ? '#3A3A3A' : '#CFCFCB';

  return (
    <Box
      sx={{
        borderRadius: variant === 'phone' ? '22px' : '12px',
        overflow: 'hidden',
        bgcolor: bar,
        border: `1px solid ${dark ? '#2E2E2E' : '#DADAD7'}`,
        boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
        p: variant === 'phone' ? '6px' : 0,
        ...sx,
      }}
    >
      {variant === 'browser' && (
        <Box
          aria-hidden="true"
          sx={{ display: 'flex', gap: '5px', alignItems: 'center', height: 22, px: 1.2 }}
        >
          {[0, 1, 2].map((i) => (
            <Box key={i} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: dot }} />
          ))}
        </Box>
      )}
      <Box
        component="img"
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        {...sizeFromRatio(ratio)}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: ratio,
          objectFit: 'cover',
          objectPosition: 'top',
          borderRadius: variant === 'phone' ? '16px' : 0,
        }}
      />
    </Box>
  );
}

// Width and height attributes from a CSS ratio like "3 / 2", so browsers
// (and Lighthouse) know the image's shape before it loads.
function sizeFromRatio(ratio) {
  const [w, h] = String(ratio).split('/').map((n) => parseFloat(n));
  if (!w || !h) return {};
  const scale = w < 100 ? 400 : 1;
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}
