import React from 'react';
import { Box, Typography, Link, Grid, IconButton } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: '#111', // deep black for contrast
        color: '#fff',
        mt: 8,
        py: 6,
        px: { xs: 3, md: 10 },
      }}
    >
      {/* Main Footer Content */}
      <Grid container spacing={4} justifyContent="space-between">
        {/* About Section */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: 'bold', mb: 1 }}
          >
            About Clothify
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}
          >
            We bring you premium streetwear with a modern, minimal aesthetic.
            Explore our exclusive collection and express your true style.
          </Typography>
        </Grid>

        {/* Quick Links Section */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: 'bold', mb: 1 }}
          >
            Quick Links
          </Typography>
          <Box>
            {[
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/products' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.path}
                color="inherit"
                underline="none"
                sx={{
                  display: 'block',
                  color: 'rgba(255,255,255,0.8)',
                  mb: 0.5,
                  transition: 'color 0.2s',
                  '&:hover': { color: '#eab308' }, // golden hover effect
                }}
              >
                {link.name}
              </Link>
            ))}
          </Box>
        </Grid>

        {/* Contact Section */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: 'bold', mb: 1 }}
          >
            Contact
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}
          >
            support@clothify.com <br />
            +92 300 1234567
          </Typography>

          {/* Social Media Icons */}
          <Box>
            <IconButton
              href="#"
              sx={{ color: '#fff', '&:hover': { color: '#eab308' } }}
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              href="#"
              sx={{ color: '#fff', '&:hover': { color: '#eab308' } }}
            >
              <FacebookIcon />
            </IconButton>
            <IconButton
              href="#"
              sx={{ color: '#fff', '&:hover': { color: '#eab308' } }}
            >
              <TwitterIcon />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom Divider */}
      <Box
        sx={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          mt: 5,
          pt: 3,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{ color: 'rgba(255,255,255,0.6)', letterSpacing: 0.3 }}
        >
          © {new Date().getFullYear()} Clothify — All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
