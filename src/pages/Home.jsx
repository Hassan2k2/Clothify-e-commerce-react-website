import React from 'react';
import { Box, Typography, Grid, Button } from '@mui/material';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { Link } from 'react-router-dom';
import videobg from '../assets/bg-video.mp4';

function Home({ onAdd }) {
  const featured = products.slice(0, 4); // first 4 products
  const moreProducts = products.slice(4, 10); // remaining products

  return (
    <div className="main-container" style={{ margin: 0, padding: 0 }}>
      {/* Fullscreen Video Section */}
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          width: '100vw',
          overflow: 'hidden',
          margin: 0,
          padding: 0,
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
          }}
        >
          <source src={videobg} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Centered Text Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            color: 'white',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            px: 2,
          }}
        >
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
            Welcome to Clothify
          </Typography>
          <Typography sx={{ maxWidth: '800px', fontSize: '1.1rem' }}>
            Our brand represents the essence of modern streetwear with an aesthetic and minimal style.
            We offer a unique collection of everyday wear that blends comfort, creativity, and confidence.
          </Typography>
        </Box>
      </Box>

      {/* Featured Section */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          p: 2,
        }}
      >
        <Typography variant="h5" sx={{ p: 2, color: 'text.primary' }}>
          Featured
        </Typography>
        
        <Button
          component={Link}
          to="/products"
          variant="text"
          sx={{ p: 2, color: 'text.primary', fontWeight: 'bold' }}
        >
          Browse all
        </Button>
      </Box>

      {/* Featured Products + Trending Text  */}
<Box
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start', 
    p: 3,
    mb: 6,
    gap: 2,
  }}
>
  {/* Featured Products Grid */}
  <Grid
    container
    spacing={2}
    sx={{
      flex: { xs: '1 1 100%', md: '0 0 75%' }, // take 75% width on desktop
    }}
  >
    {featured.map((p) => (
      <Grid item xs={6} sm={6} md={3} key={p.id}>
        <ProductCard product={p} onAdd={onAdd} />
      </Grid>
    ))}
  </Grid>

  {/* Right: Trending Text Div */}
  <Box
  sx={{
    flex: { xs: '1 1 100%', md: '0 0 22%' }, // 100% width on mobile, 22% on desktop
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start', // aligns to top
    alignItems: { xs: 'center', md: 'flex-start' }, // center on mobile, left on desktop
    textAlign: { xs: 'center', md: 'left' },        // center text on mobile
    p: 2,
    mt: { xs: 4, md: 10 },                          // add top margin only for mobile
  }}
>
  <Typography
    variant="h4"
    sx={{
      fontWeight: 'bold',
      color: '#111',
      mb: 1,
      fontSize: { xs: '1.6rem', md: '2rem' }, // responsive font size
    }}
  >
    Trending Now
  </Typography>

  <Typography
    sx={{
      color: 'text.secondary',
      mb: 2,
      fontSize: '0.95rem',
      maxWidth: { xs: '85%', md: '100%' }, // narrower on mobile
    }}
  >
    Discover our latest streetwear.
  </Typography>

  <Button
    component={Link}
    to="/products"
    variant="contained"
    sx={{
      backgroundColor: '#111',
      color: '#fff',
      textTransform: 'none',
      borderRadius: '20px',
      px: 3,
      py: 0.8,
      '&:hover': { backgroundColor: '#eab308', color: '#111' },
    }}
  >
    Shop Now
  </Button>
</Box>
</Box>


      {/* More Products Section */}
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: 'bold', color: 'text.primary', mb: 3 }}
        >
          Explore More
        </Typography>
      </Box>

      {/* More Products Grid */}
      <Grid
        container
        spacing={1}
        sx={{ p: 3, mb: 6 }}
      >
        {moreProducts.map((p) => (
          <Grid item xs={6} sm={4} md={2} key={p.id}>
            <ProductCard product={p} onAdd={onAdd} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Home;
