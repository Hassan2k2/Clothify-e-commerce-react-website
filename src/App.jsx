import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import { useDispatchCart } from './context/CartContext.jsx';
import { Snackbar } from '@mui/material';
import Footer from './components/Footer.jsx';


function App() {
  const dispatch = useDispatchCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [snack, setSnack] = useState({ open: false, text: '' });

  const handleAdd = (p) => {
    dispatch({ type: 'ADD_ITEM', payload: { id: p.id, title: p.title, price: p.price, image: p.image, qty: p.qty || 1, size: p.size } });
    setSnack({ open: true, text: 'Item added to cart' });
  };

  return (
    <>
      <Navbar onSearch={setSearchQuery} />
      <Routes>
        <Route path="/" element={<Home onAdd={handleAdd} />} />
        <Route path="/products" element={<Products onAdd={handleAdd} searchQuery={searchQuery} />} />
        <Route path="/product/:id" element={<ProductDetails onAdd={handleAdd} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

      <Footer />

      <Snackbar
        open={snack.open}
        autoHideDuration={1800}
        message={snack.text}
        onClose={() => setSnack({ ...snack, open: false })}
      />
    </>
  );
}

export default App;
