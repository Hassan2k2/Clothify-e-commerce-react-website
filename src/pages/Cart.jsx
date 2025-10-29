import React from 'react';
import { Box, Typography, Paper, Button, Divider } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'; // 🛒 Import cart icon
import { useCart, useDispatchCart } from '../context/CartContext.jsx';
import CartItem from '../components/CartItem.jsx';
import { Link } from 'react-router-dom';

function Cart() {
  const { items } = useCart();
  const dispatch = useDispatchCart();

  const handleRemove = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const handleUpdate = (id, qty) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="main-container">
      {/* Header Section */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          mb: 3,
          justifyContent: { xs: 'center', md: 'flex-start' },
        }}
      >
        <ShoppingCartOutlinedIcon
          sx={{
            fontSize: 34,
            color: '#111',
          }}
        />
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            color: '#111',
          }}
        >
          Your Cart
        </Typography>
      </Box>

      {/* Cart Content */}
      <Paper
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 3,
          backgroundColor: '#fffdf7',
          boxShadow: '0 2px 15px rgba(0,0,0,0.05)',
        }}
      >
        {items.length === 0 ? (
          <Box
            sx={{
              p: 4,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" sx={{ mb: 1 }}>
              Your cart is empty 
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>
              Start exploring our latest collection!
            </Typography>
            <Button
              component={Link}
              to="/products"
              variant="contained"
              sx={{
                backgroundColor: '#111',
                color: '#fff',
                borderRadius: '25px',
                px: 3,
                py: 1,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': { backgroundColor: '#eab308', color: '#111' },
              }}
            >
              Browse Products
            </Button>
          </Box>
        ) : (
          <Box>
            {items.map((item, index) => (
              <React.Fragment key={item.id}>
                <CartItem
                  item={item}
                  onRemove={handleRemove}
                  onUpdate={handleUpdate}
                />
                {index < items.length - 1 && <Divider sx={{ my: 2 }} />}
              </React.Fragment>
            ))}

            {/* Total + Buttons */}
            <Divider sx={{ mt: 3, mb: 2 }} />
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: 2,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: '#111',
                }}
              >
                Total: Rs {total.toFixed(0)}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  component={Link}
                  to="/checkout"
                  variant="contained"
                  sx={{
                    backgroundColor: '#111',
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: '25px',
                    px: 3,
                    py: 1,
                    '&:hover': { backgroundColor: '#eab308', color: '#111' },
                  }}
                >
                  Checkout
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => dispatch({ type: 'CLEAR_CART' })}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    borderRadius: '25px',
                  }}
                >
                  Clear
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Paper>
    </div>
  );
}

export default Cart;
