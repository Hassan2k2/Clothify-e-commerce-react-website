import React, { useState, useMemo } from 'react';
import { Grid, Box, Typography, Select, MenuItem, FormControl, InputLabel, Paper } from '@mui/material';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

function Products({ onAdd, searchQuery = '' }) {
  const [category, setCategory] = useState('All');
  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p => p.category)))], []);

  const filtered = products.filter((p) => {
    const matchCategory = category === 'All' || p.category === category;
    const matchSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) || p.longDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="main-container">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" sx={{fontWeight:'bold'}}>Products</Typography>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Category</InputLabel>
          <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
            {categories.map(c => <MenuItem value={c} key={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      <Paper sx={{ p: 1, backgroundColor: 'transparent', boxShadow: 'none' }}>
        <Grid container spacing={1}>
          {filtered.map(p => (
            <Grid item xs={6} sm={3} md={2} key={p.id}>
              <ProductCard product={p} onAdd={onAdd} />
            </Grid>
          ))}
          {filtered.length === 0 && <Typography sx={{ p: 2 }}>No products found.</Typography>}
        </Grid>
      </Paper>
    </div>
  );
}

export default Products;
