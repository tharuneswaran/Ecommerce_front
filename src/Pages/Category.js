import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../config';
import './Home.css';

const Category = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        axios.get(`${API_URL}/categories`)
            .then(res => setCategories(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <section className="trending-section">
            <h2 className="trending-title">Category</h2>
            <div className="category-grid">
                {categories.map((item, index) => (
                    <Link to={item.link || '/shop'} className="category-card" key={item._id || index}>
                        <div className="category-img-box">
                            <img src={item.image} alt={item.title} />
                        </div>
                        <p className="category-label">{item.title}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Category;