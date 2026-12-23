import React from 'react';
import {
  Box,
  Button,
  Card,
  CardMedia,
  Divider,
  IconButton,
  Paper,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';

const parsePrice = (value) => {
  return Number(String(value || 0).replace(/[^0-9.]/g, '')) || 0;
};

const Cart = ({ cart, setCart }) => {
  const updateQty = (id, delta) => {
    const updated = cart
      .map((item) =>
        item._id === id
          ? { ...item, qty: (item.qty || 1) + delta }
          : item
      )
      .filter((item) => item.qty > 0);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + parsePrice(item.discountPrice || item.productPrice) * (item.qty || 1),
    0
  );

  return (
    <Box sx={{ backgroundColor: '#f7f4ef', minHeight: 'calc(100vh - 120px)', py: 6, px: 3 }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 600,
              color: '#1a1a1a',
              letterSpacing: '1px',
            }}
          >
            Shopping Bag
          </Typography>
          <Box sx={{ width: 64, height: '2px', backgroundColor: '#b08d57', mx: 'auto', mt: 1.5 }} />
        </Box>

        {cart.length === 0 ? (
          <Paper
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: 0,
              border: '1px solid #dfd8cc',
              borderTop: '3px solid #b08d57',
              boxShadow: 'none',
            }}
          >
            <Typography sx={{ mb: 2.5, color: '#66615a' }}>
              Your shopping bag is currently empty.
            </Typography>
            <Button
              component={Link}
              to="/shop"
              variant="contained"
              sx={{
                backgroundColor: '#111111',
                color: '#f7f4ef',
                textTransform: 'uppercase',
                letterSpacing: '1.8px',
                fontSize: '11.5px',
                fontWeight: 700,
                borderRadius: 0,
                px: 4,
                py: 1.1,
                boxShadow: 'none',
                '&:hover': { backgroundColor: '#b08d57', color: '#111111', boxShadow: 'none' },
              }}
            >
              Continue Shopping
            </Button>
          </Paper>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 310px' },
              gap: 3,
              alignItems: 'start',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {cart.map((item) => {
                const price = parsePrice(item.discountPrice || item.productPrice);
                const qty = item.qty || 1;
                return (
                  <Card
                    key={item._id}
                    sx={{
                      display: 'flex',
                      gap: 2.5,
                      p: 2.5,
                      borderRadius: 0,
                      border: '1px solid #dfd8cc',
                      boxShadow: 'none',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <Box
                      sx={{
                        width: 112,
                        height: 112,
                        flexShrink: 0,
                        backgroundColor: '#f3efe8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 1,
                        border: '1px solid #efebe4',
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={(item.productImage || '').replace(/"/g, '').trim()}
                        alt={item.productName}
                        sx={{
                          maxHeight: '100%',
                          maxWidth: '100%',
                          width: 'auto',
                          objectFit: 'contain',
                        }}
                      />
                    </Box>

                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        sx={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontWeight: 600,
                          fontSize: '16px',
                          color: '#1a1a1a',
                        }}
                      >
                        {item.productName}
                      </Typography>
                      {item.productCategory && (
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#8e6f3f',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            fontWeight: 700,
                            display: 'block',
                            mt: 0.25,
                          }}
                        >
                          {item.productCategory}
                        </Typography>
                      )}
                      {item.offer && (
                        <Typography sx={{ fontSize: '11px', color: '#3b6247', fontWeight: 700, mt: 0.5 }}>
                          {item.offer}
                        </Typography>
                      )}

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1.75, flexWrap: 'wrap' }}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid #dfd8cc',
                            borderRadius: 0,
                          }}
                        >
                          <IconButton size="small" onClick={() => updateQty(item._id, -1)} sx={{ borderRadius: 0 }}>
                            −
                          </IconButton>
                          <Typography sx={{ px: 1.5, fontSize: '13px', fontWeight: 700 }}>
                            {qty}
                          </Typography>
                          <IconButton size="small" onClick={() => updateQty(item._id, 1)} sx={{ borderRadius: 0 }}>
                            +
                          </IconButton>
                        </Box>

                        <Button
                          size="small"
                          onClick={() => removeItem(item._id)}
                          sx={{
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            fontSize: '10.5px',
                            fontWeight: 700,
                            color: '#7a2e2e',
                          }}
                        >
                          Remove
                        </Button>
                      </Box>
                    </Box>

                    <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                      <Typography fontWeight="bold" sx={{ fontSize: '17px', color: '#111111' }}>
                        ₹{price * qty}
                      </Typography>
                      {qty > 1 && (
                        <Typography variant="caption" sx={{ color: '#66615a' }}>
                          ₹{price} each
                        </Typography>
                      )}
                    </Box>
                  </Card>
                );
              })}
            </Box>

            <Paper
              sx={{
                p: 3,
                borderRadius: 0,
                border: '1px solid #dfd8cc',
                borderTop: '3px solid #b08d57',
                boxShadow: 'none',
                backgroundColor: '#ffffff',
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  mb: 1.5,
                  color: '#1a1a1a',
                }}
              >
                Order Summary
              </Typography>
              <Divider sx={{ borderColor: '#efebe4', mb: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography sx={{ fontSize: '14px', color: '#66615a' }}>
                  Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </Typography>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#111111' }}>
                  ₹{subtotal}
                </Typography>
              </Box>
              <Button
                variant="contained"
                fullWidth
                onClick={() => {
                  alert(`Order placed! Total: ₹${subtotal}`);
                  clearCart();
                }}
                sx={{
                  backgroundColor: '#111111',
                  color: '#f7f4ef',
                  textTransform: 'uppercase',
                  letterSpacing: '1.8px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  borderRadius: 0,
                  py: 1.2,
                  boxShadow: 'none',
                  mb: 1.25,
                  '&:hover': { backgroundColor: '#b08d57', color: '#111111', boxShadow: 'none' },
                }}
              >
                Proceed to Buy
              </Button>
              <Button
                component={Link}
                to="/shop"
                variant="outlined"
                fullWidth
                sx={{
                  textTransform: 'uppercase',
                  letterSpacing: '1.4px',
                  fontSize: '11px',
                  fontWeight: 700,
                  borderRadius: 0,
                  py: 1,
                  color: '#1a1a1a',
                  borderColor: '#dfd8cc',
                  '&:hover': { borderColor: '#111111', backgroundColor: '#f7f4ef' },
                }}
              >
                Continue Shopping
              </Button>
            </Paper>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Cart;
