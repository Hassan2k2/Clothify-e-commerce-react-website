import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button, Dialog, DialogTitle, DialogContent, DialogActions, Box } from '@mui/material';
import { Link } from 'react-router-dom';

function ProductCard({ product, onAdd }) {
  const [open, setOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const sizes = ['S', 'M', 'L', 'XL'];

  const handleAddClick = () => setOpen(true);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size!');
      return;
    }
    onAdd?.({ ...product, qty: 1, size: selectedSize });
    setOpen(false);
    setSelectedSize('');
  };

  return (
    <>
      {/* Product Card */}
      <Card
        sx={{
          backgroundColor: '#fdf6e3',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          borderRadius: 2,
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
          },
        }}
      >
        {/* Product Image */}
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{
            height: { xs: 180, sm: 200, md: 220, lg: 230 }, // responsive height
            width: '100%',
            objectFit: 'cover', // crops evenly
            objectPosition: 'center', // centers image
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            aspectRatio: '4 / 5', 
          }}
        />

        {/* Product Details */}
        <CardContent sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>
            {product.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.category}
          </Typography>
          <Typography sx={{ mt: 1, fontWeight: 700, color: '#111' }}>
            Rs {product.price}
          </Typography>
        </CardContent>

        {/* Action Buttons */}
        <CardActions sx={{ gap: 1, pb: 1.5, px: 1.5 }}>
          <Button
            size="small"
            component={Link}
            to={`/product/${product.id}`}
            sx={{
              color: '#111',
              textTransform: 'none',
              border: '1px solid #ddd',
              px: 2,
              borderRadius: '20px',
              '&:hover': { backgroundColor: '#eab308' },
            }}
          >
            View
          </Button>

          <Button
            size="small"
            onClick={handleAddClick}
            sx={{
              backgroundColor: '#111',
              color: '#fff',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '20px',
              px: 2,
              '&:hover': { backgroundColor: '#eab308', color: '#111' },
            }}
          >
            Add
          </Button>
        </CardActions>
      </Card>

      {/* Size Selection Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { borderRadius: 2, p: 1.5 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 600 }}>Select Size</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
            {sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? 'contained' : 'outlined'}
                onClick={() => setSelectedSize(size)}
                sx={{
                  minWidth: 50,
                  borderColor: '#111',
                  color: selectedSize === size ? '#fff' : '#111',
                  backgroundColor: selectedSize === size ? '#111' : 'transparent',
                  '&:hover': {
                    backgroundColor: selectedSize === size ? '#111' : '#fdf6e3',
                  },
                }}
              >
                {size}
              </Button>
            ))}
          </Box>
        </DialogContent>

        <DialogActions sx={{ pr: 2.5, pb: 1.5 }}>
          <Button onClick={() => setOpen(false)} sx={{ color: '#555' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAddToCart}
            sx={{
              backgroundColor: '#eab308',
              color: '#111',
              fontWeight: 600,
              '&:hover': { backgroundColor: '#111', color: '#fff' },
            }}
          >
            Add to Cart
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default ProductCard;
