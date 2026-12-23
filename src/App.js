
import React, { useState } from 'react';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Category from './Pages/Category';
import Shop from './Pages/Shop';
import AddProduct from './Pages/AddProduct';
import Login from './Pages/Login';
import Cart from './Pages/Cart';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem('isLoggedIn') === 'true'
  );

  const handleLogin = () => {
    sessionStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      const updated = exists
        ? prev.map((item) =>
            item._id === product._id
              ? { ...item, qty: (item.qty || 1) + 1 }
              : item
          )
        : [...prev, { ...product, qty: 1 }];
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop onAddToCart={handleAddToCart} />} />
        <Route path='/category' element={<Category />} />
        <Route path='/add-product' element={<AddProduct />} />
        <Route path='/login' element={<Login onLogin={handleLogin} />} />
        <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
