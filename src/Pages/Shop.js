import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../config';
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Chip,
    Rating,
    Typography,
} from '@mui/material';

const Shop = ({ onAddToCart }) => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = (searchParams.get('search') || '').trim();

    const filteredProducts = searchQuery
        ? products.filter(item => {
            const q = searchQuery.toLowerCase();
            return (
                (item.productName || '').toLowerCase().includes(q) ||
                (item.productCategory || '').toLowerCase().includes(q) ||
                (item.description || '').toLowerCase().includes(q)
            );
        })
        : products;

    const handleAddToCart = (item) => {
        if (onAddToCart) {
            onAddToCart(item);
        }
        navigate('/cart');
    };

    useEffect(() => {
        axios.get(`${API_URL}/addProducts`)
            .then(res => {
                const validProducts = res.data.filter(item => item.productName && item.productName.trim() !== "");
                setProducts(validProducts);
            })
            .catch(err => console.log(err));
    }, []);

    return (
        <Box sx={{ backgroundColor: '#f7f4ef', minHeight: 'calc(100vh - 120px)', py: 6, px: 3 }}>
            <Box sx={{ maxWidth: 1280, mx: 'auto' }}>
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
                        The Collection
                    </Typography>
                    <Box sx={{ width: 72, height: '2px', backgroundColor: '#b08d57', mx: 'auto', mt: 1.5 }} />
                </Box>

                {searchQuery && (
                    <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <Typography sx={{ color: '#66615a', fontSize: '14px', mb: 1 }}>
                            Showing results for <strong>&ldquo;{searchQuery}&rdquo;</strong> ({filteredProducts.length})
                        </Typography>
                        <Button
                            size="small"
                            onClick={() => setSearchParams({})}
                            sx={{
                                color: '#8e6f3f',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                fontSize: '11px',
                                fontWeight: 700,
                            }}
                        >
                            Clear Search
                        </Button>
                    </Box>
                )}

                {filteredProducts.length === 0 ? (
                    <Typography align="center" sx={{ mt: 6, color: '#66615a' }}>
                        {searchQuery
                            ? `No products found matching "${searchQuery}".`
                            : 'No products found. Add one from the + button in the header.'}
                    </Typography>
                ) : (
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 240px))',
                            justifyContent: 'center',
                            gap: 3,
                        }}
                    >
                        {filteredProducts.map((item, index) => (
                            <Card
                                key={item._id || index}
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: 0,
                                    border: '1px solid #dfd8cc',
                                    boxShadow: 'none',
                                    backgroundColor: '#ffffff',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 8px 24px rgba(17, 17, 17, 0.08)',
                                        borderColor: '#b08d57',
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        height: 190,
                                        backgroundColor: '#f3efe8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        p: 1.5,
                                        borderBottom: '1px solid #efebe4',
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

                                <CardContent sx={{ flexGrow: 1, p: 2, '&:last-child': { pb: 1.5 } }}>
                                    {item.productCategory && (
                                        <Chip
                                            label={item.productCategory}
                                            size="small"
                                            sx={{
                                                height: 18,
                                                fontSize: '9.5px',
                                                letterSpacing: '1px',
                                                textTransform: 'uppercase',
                                                fontWeight: 700,
                                                borderRadius: 0,
                                                mb: 1,
                                                backgroundColor: '#f3efe8',
                                                color: '#8e6f3f',
                                            }}
                                        />
                                    )}

                                    <Typography
                                        sx={{
                                            fontFamily: "'Playfair Display', Georgia, serif",
                                            fontSize: '14.5px',
                                            fontWeight: 600,
                                            lineHeight: 1.35,
                                            color: '#1a1a1a',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                            minHeight: '39px',
                                        }}
                                    >
                                        {item.productName}
                                    </Typography>

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.75 }}>
                                        <Rating
                                            value={Number(item.rating) || 0}
                                            precision={0.5}
                                            readOnly
                                            size="small"
                                            sx={{ fontSize: '14px', color: '#b08d57' }}
                                        />
                                        <Typography sx={{ fontSize: '11.5px', color: '#66615a' }}>
                                            ({item.rating})
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 0.75, mt: 1 }}>
                                        <Typography sx={{ fontSize: '17px', fontWeight: 700, color: '#111111' }}>
                                            ₹{item.discountPrice || item.productPrice}
                                        </Typography>
                                        {item.discountPrice && (
                                            <Typography
                                                sx={{
                                                    fontSize: '11.5px',
                                                    color: '#8a8278',
                                                    textDecoration: 'line-through',
                                                }}
                                            >
                                                ₹{item.productPrice}
                                            </Typography>
                                        )}
                                        {item.offerPercentage && (
                                            <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#8e6f3f' }}>
                                                -{item.offerPercentage}
                                            </Typography>
                                        )}
                                    </Box>

                                    {item.discountOffer && (
                                        <Typography sx={{ fontSize: '11px', color: '#66615a', mt: 0.25 }}>
                                            Save ₹{item.discountOffer}
                                        </Typography>
                                    )}

                                    <Typography
                                        sx={{
                                            fontSize: '11.5px',
                                            color: '#66615a',
                                            mt: 0.75,
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {item.description}
                                    </Typography>

                                    {item.offer && (
                                        <Typography sx={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: '#3b6247', mt: 0.75 }}>
                                            {item.offer}
                                        </Typography>
                                    )}
                                </CardContent>

                                <CardActions sx={{ px: 2, pt: 0, pb: 2 }}>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        fullWidth
                                        onClick={() => handleAddToCart(item)}
                                        sx={{
                                            backgroundColor: '#111111',
                                            color: '#f7f4ef',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1.5px',
                                            fontWeight: 700,
                                            fontSize: '10.5px',
                                            borderRadius: 0,
                                            py: 0.9,
                                            boxShadow: 'none',
                                            '&:hover': {
                                                backgroundColor: '#b08d57',
                                                color: '#111111',
                                                boxShadow: 'none',
                                            },
                                        }}
                                    >
                                        Add to Cart
                                    </Button>
                                </CardActions>
                            </Card>
                        ))}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default Shop;