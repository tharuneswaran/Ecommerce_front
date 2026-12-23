import React, { useState } from 'react'
import { TextField, Button } from '@mui/material';
import './AddProduct.css';
import axios from 'axios';
import API_URL from '../config';

const AddProduct = () => {

  const [product, setProduct] = useState({
    productName: sessionStorage.getItem("productName") || "",
    productCategory: sessionStorage.getItem("productCategory") || "",
    productPrice: sessionStorage.getItem("productPrice") || "",
    discountPrice: sessionStorage.getItem("discountPrice") || "",
    discountOffer: sessionStorage.getItem("discountOffer") || "",
    offerPercentage: sessionStorage.getItem("offerPercentage") || "",
    description: sessionStorage.getItem("description") || "",
    productImage: sessionStorage.getItem("productImage") || "",
    offer: sessionStorage.getItem("offer") || "",
    rating: sessionStorage.getItem("rating") || "",
  })
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
    sessionStorage.setItem(name, value);
  }
  const handleSubmit = () => {
    if (!product.productName.trim()) {
      alert('Please enter a product name!');
      return;
    }

    const cleanedProduct = {
      ...product,
      productImage: product.productImage.replace(/"/g, '').trim(),
    };

    axios.post(`${API_URL}/addProducts`, cleanedProduct)
      .then(res => {
        console.log(res.data);
        alert('Product added!');
        sessionStorage.clear();
        setProduct({
          productName: "",
          productCategory: "",
          productPrice: "",
          discountPrice: "",
          discountOffer: "",
          offerPercentage: "",
          description: "",
          productImage: "",
          offer: "",
          rating: "",
        });
      })
      .catch(err => console.log(err));
  }


  return (
    <div className='add-product-page'>
      <div className='add-product-card'>
        <h2 className='add-product-title'>Add New Product</h2>
        <div className='add-product-divider' />
        <div className='textField'>
          <TextField onChange={handleChange} name="productName" label="Product Name" value={product.productName} size="small" />
          <TextField onChange={handleChange} name="productCategory" label="Category" value={product.productCategory} size="small" />
          <TextField onChange={handleChange} name="productPrice" label="Price" value={product.productPrice} size="small" />
          <TextField onChange={handleChange} name="discountPrice" label="Discount Price" value={product.discountPrice} size="small" />
          <TextField onChange={handleChange} name="discountOffer" label="Discount Offer" value={product.discountOffer} size="small" />
        </div>
        <div className='textField'>
          <TextField onChange={handleChange} name="offerPercentage" label="Offer Percentage" value={product.offerPercentage} size="small" />
          <TextField onChange={handleChange} name="description" label="Description" value={product.description} size="small" />
          <TextField onChange={handleChange} name="productImage" label="Product Image URL" value={product.productImage} size="small" />
          <TextField onChange={handleChange} name="offer" label="Offer" value={product.offer} size="small" />
          <TextField onChange={handleChange} name="rating" label="Rating" value={product.rating} size="small" />
        </div>
        <div className='add-product-actions'>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: '#111111',
              color: '#f7f4ef',
              px: 5,
              py: 1.2,
              borderRadius: 0,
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
            Add Product
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AddProduct