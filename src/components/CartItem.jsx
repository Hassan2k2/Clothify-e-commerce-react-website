import React from 'react';
import { Box, Typography, IconButton, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function CartItem({ item, onRemove, onUpdate }) {
  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 1, borderBottom: '1px solid #eee' }}>
      <img src={item.image} alt={item.title} style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 6 }} />
      <Box sx={{ flex: 1 }}>
        <Typography variant="subtitle1">{item.title}</Typography>
        <Typography variant="body2" color="text.secondary">Rs {item.price}</Typography>

        {/* 👕 Added this block to show selected size */}
  {item.size && (
    <Typography
      variant="body2"
      sx={{
        fontWeight: 500,
        color: '#2e7d32',
        mt: 0.5,
      }}
    >
      Size: {item.size}
    </Typography>
  )}
      </Box>
      <TextField
        value={item.qty}
        onChange={(e) => onUpdate(item.id, Math.max(1, Number(e.target.value || 1)))}
        type="number"
        inputProps={{ min: 1, style: { width: 60, textAlign: 'center' } }}
        size="small"
      />
      <Typography>Rs {(item.price * item.qty).toFixed(0)}</Typography>
      <IconButton onClick={() => onRemove(item.id)}>
        <DeleteIcon />
      </IconButton>
    </Box>
  );
}

export default CartItem;
