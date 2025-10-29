import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button } from '@mui/material';
import { useDispatchCart } from '../context/CartContext.jsx';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

function Checkout() {
  const dispatch = useDispatchCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    dispatch({ type: 'CLEAR_CART' });
  };

  // ✅ Thank You Page
  if (submitted)
    return (
      <div className="main-container">
        <Paper
          sx={{
            p: { xs: 3, md: 5 },
            textAlign: 'center',
            mt: 4,
            borderRadius: 3,
            backgroundColor: '#fffdf7',
            boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
          }}
        >
          <CheckCircleOutlineIcon
            sx={{ fontSize: 60, color: '#eab308', mb: 2 }}
          />
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
            Thank You!
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Your order has been placed successfully. <br />
            We’ll contact you at <strong>{form.email}</strong> for confirmation.
          </Typography>
        </Paper>
      </div>
    );

  // ✅ Checkout Form
  return (
    <div className="main-container">
      <Paper
        sx={{
          p: { xs: 3, md: 5 },
          mt: 4,
          borderRadius: 3,
          backgroundColor: '#fffdf7',
          boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
          maxWidth: 600,
          mx: 'auto',
        }}
      >
        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#111',
          }}
        >
          Checkout
        </Typography>

        <Box
          component="form"
          onSubmit={submit}
          sx={{
            display: 'grid',
            gap: 2.5,
          }}
        >
          <TextField
            required
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth
          />
          <TextField
            required
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            fullWidth
          />
          <TextField
            required
            label="Shipping Address"
            multiline
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: '#111',
              color: '#fff',
              fontWeight: 600,
              borderRadius: '30px',
              py: 1.2,
              '&:hover': {
                backgroundColor: '#eab308',
                color: '#111',
              },
            }}
          >
            Place Order
          </Button>
        </Box>
      </Paper>
    </div>
  );
}

export default Checkout;
