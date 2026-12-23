import React, { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      alert(`Account created for ${formData.name}!`);
      setIsSignup(false);
      setFormData({ name: '', email: '', password: '' });
    } else {
      alert(`Welcome back, ${formData.email}!`);
      if (onLogin) {
        onLogin();
      }
      navigate('/');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #111111 0%, #23201c 100%)',
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: 5,
          width: '100%',
          maxWidth: 420,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          borderRadius: 0,
          backgroundColor: '#f7f4ef',
          border: '1px solid #dfd8cc',
          borderTop: '4px solid #b08d57',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 1 }}>
          <Typography
            sx={{
              fontFamily: "'Lato', sans-serif",
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#8e6f3f',
              mb: 0.75,
            }}
          >
            Men&apos;s Collection
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 600,
              color: '#1a1a1a',
            }}
          >
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </Typography>
          <Box sx={{ width: 52, height: '2px', backgroundColor: '#b08d57', mx: 'auto', mt: 1.5 }} />
        </Box>

        {isSignup && (
          <TextField
            required
            name="name"
            label="Full Name"
            variant="outlined"
            fullWidth
            size="small"
            value={formData.name}
            onChange={handleChange}
            sx={{ backgroundColor: '#ffffff' }}
          />
        )}

        <TextField
          required
          type="email"
          name="email"
          label="Email Address"
          variant="outlined"
          fullWidth
          size="small"
          value={formData.email}
          onChange={handleChange}
          sx={{ backgroundColor: '#ffffff' }}
        />

        <TextField
          required
          type="password"
          name="password"
          label="Password"
          variant="outlined"
          fullWidth
          size="small"
          value={formData.password}
          onChange={handleChange}
          sx={{ backgroundColor: '#ffffff' }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{
            mt: 0.5,
            py: 1.25,
            borderRadius: 0,
            backgroundColor: '#111111',
            color: '#f7f4ef',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontSize: '12px',
            fontWeight: 700,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#b08d57',
              color: '#111111',
              boxShadow: 'none',
            },
          }}
        >
          {isSignup ? 'Sign Up' : 'Sign In'}
        </Button>

        <Typography align="center" variant="body2" sx={{ color: '#66615a', mt: 0.5 }}>
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <Button
            size="small"
            onClick={() => setIsSignup(!isSignup)}
            sx={{
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '11.5px',
              fontWeight: 700,
              color: '#8e6f3f',
              '&:hover': { backgroundColor: 'transparent', color: '#111111' },
            }}
          >
            {isSignup ? 'Sign In' : 'Sign Up'}
          </Button>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
