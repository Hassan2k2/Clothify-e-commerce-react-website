import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Box, InputBase } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Navbar({ onSearch }) {
  const { items } = useCart();
  const navigate = useNavigate();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <AppBar position="static" color="transparent" sx={{ boxShadow: 'none', px: 2, py: 0 }}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <Typography variant="h6" component={Link} to="/" sx={{ color: 'black', textDecoration: 'none', flexShrink: 0, fontWeight: 'bold' }}>
          Clothify
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
          <Typography component={Link} to="/" sx={{ color: 'inherit', textDecoration: 'none' }}>Home</Typography>
          <Typography component={Link} to="/products" sx={{ color: 'inherit', textDecoration: 'none' }}>Products</Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.08)', px: 1, borderRadius: 1 }}>
          <SearchIcon />
          <InputBase placeholder="Search" onChange={(e) => onSearch?.(e.target.value)} sx={{ ml: 1, color: 'inherit' }} />
        </Box>

        <IconButton color="inherit" onClick={() => navigate('/cart')}>
          <Badge badgeContent={count} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
