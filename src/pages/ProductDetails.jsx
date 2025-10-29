import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products.js';
import { Box, Typography, Button, Paper, List } from '@mui/material';
import SizeChart from '../assets/size-chart.png';

function ProductDetails({ onAdd }) {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === String(id));
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return (
      <div className="main-container">
        <Typography variant="h6">Product not found.</Typography>
      </div>
    );
  }

  const sizes = ['S', 'M', 'L', 'XL'];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size before adding to cart.');
      return;
    }
    onAdd?.({ ...product, qty: 1, size: selectedSize });
  };

  return (
    <div className="main-container">
      <Paper
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 3,
          backgroundColor: '#fff6e1',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            alignItems: { xs: 'center', md: 'flex-start' },
          }}
        >
          {/* Product Image */}
          <Box
            sx={{
              flex: { md: '0 0 380px' },
              width: { xs: '100%', md: 'auto' },
              textAlign: 'center',
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: '100%',
                maxWidth: '380px',
                borderRadius: '12px',
                objectFit: 'cover',
              }}
            />
          </Box>

          {/* Product Info */}
          <Box sx={{ flex: 1, mt: { xs: 2, md: 0 } }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {product.title}
            </Typography>

            <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
              Rs {product.price}
            </Typography>

            <Typography sx={{ mt: 2, fontSize: '1rem', lineHeight: 1.5 }}>
              {product.shortDesc}
            </Typography>

            <Typography sx={{ mt: 2, fontSize: '0.95rem', lineHeight: 1.6 }}>
              {product.longDesc}
            </Typography>

            {/* Features */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Features
              </Typography>
              <List sx={{ pl: 2, lineHeight: 1.8 }}>
                {product.Feature?.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </List>
            </Box>

            {/* Size Selector */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Select Size
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {sizes.map(size => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'contained' : 'outlined'}
                    onClick={() => setSelectedSize(size)}
                    sx={{
                      borderColor: '#111',
                      color: selectedSize === size ? '#fff' : '#111',
                      backgroundColor:
                        selectedSize === size ? '#111' : 'transparent',
                      '&:hover': {
                        backgroundColor:
                          selectedSize === size ? '#111' : '#f7f7f7',
                      },
                    }}
                  >
                    {size}
                  </Button>
                ))}
              </Box>
              <Typography sx={{ mt: 1 }}>
                Selected Size: {selectedSize || 'None'}
              </Typography>
            </Box>

            {/* Size Chart */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Size Chart
              </Typography>
              <img
                src={SizeChart}
                alt="Size Chart"
                style={{
                  width: '100%',
                  maxWidth: '350px',
                  borderRadius: '8px',
                  border: '1px solid #eee',
                }}
              />
            </Box>

            {/* Add to Cart */}
            <Box sx={{ mt: 4 }}>
              <Button
                variant="contained"
                onClick={handleAddToCart}
                sx={{
                  backgroundColor: '#111',
                  color: '#fff',
                  fontWeight: 600,
                  textTransform: 'none',
                  px: 3,
                  py: 1,
                  borderRadius: '25px',
                  '&:hover': {
                    backgroundColor: '#eab308',
                    color: '#111',
                  },
                }}
              >
                Add to Cart
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </div>
  );
}

export default ProductDetails;
