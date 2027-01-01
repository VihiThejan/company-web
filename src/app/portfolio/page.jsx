'use client';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CallToActionCards from '@/components/other/homeUi/CallToActionCards';
import TeamCard from '@/components/common/TeamCard';
import ProjectShowCase from '@/components/other/portfolioUi/ProjectShowCase';
import ProductsSection from '@/components/other/homeUi/ProductsSection';
import DemoGallery from '@/components/other/homeUi/DemoGallery';
import PageIntro from '@/components/common/PageIntro';

export default function Portfolio() {
  return (
    <Box
      sx={{
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#fff',
      }}
    >
      <Box sx={{ width: '100%', pt: { xs: 15, sm: 18, md: 20 } }}>
        <PageIntro title="Our Portfolio">
          Our own products, the platforms, apps and websites we have built for clients, and twelve live demo websites you can try.
        </PageIntro>
      </Box>
      <Box sx={{ mx: { xs: 2, md: 4, lg: 8 }, mt: { xs: 4, md: 6 } }}>
        <ProductsSection />
      </Box>
      <Box className="hover-section" sx={{ mb: '50px', pt: { xs: 2, md: 4 } }}>
        <ProjectShowCase />
      </Box>
      <Box sx={{ mx: { xs: 2, md: 4, lg: 8 } }}>
        <DemoGallery />
      </Box>
      <Box
        className="hover-section"
        sx={{
          width: '100%',
          px: { xs: 2, sm: 4 },
          pt: { xs: 0, md: 10 },
          pb: 2,
        }}
      >
        <TeamCard />
      </Box>
      <Box className="hover-section" sx={{ width: '100%', px: { xs: 2, sm: 4 } }}>
        <CallToActionCards />
      </Box>
    </Box>
  );
}
