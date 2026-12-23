import React, { useEffect, useRef, useState } from "react";
import './Header.css'
import { FiHeart, FiSearch, FiShoppingBag, FiUser, FiX } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom';
import logo from './mens-collection-logo.jpg';

const Header = () => {
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const inputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (showSearch && inputRef.current) {
            inputRef.current.focus();
        }
    }, [showSearch]);

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        if (trimmed) {
            navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
        } else {
            navigate('/shop');
        }
    };

    const handleClose = () => {
        setShowSearch(false);
        setSearchQuery("");
        navigate('/shop');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setShowSearch(false);
        }
    };

    return (
        <>
        <div className="announcement-bar">
          <div className="announcement-track">
            Men's Collection — Exclusive New Arrivals &amp; Seasonal Offers &bull; Complimentary Exchange Available
          </div>
        </div>

        <header className="header-container">
            <Link to="/" className="header-logo-link">
                <img src={logo} alt="Men's Collection Logo"/>
            </Link>
            <nav className="menu">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/category">Category</Link>
            </nav>
            <div className="icons">
                <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setShowSearch((prev) => !prev)}
                    aria-label="Toggle search bar"
                >
                    <FiSearch />
                </button>
                <Link to="/login" aria-label="Account">
                    <FiUser/>
                </Link>
                <FiHeart/>
                <Link to="/cart" aria-label="Cart">
                    <FiShoppingBag/>
                </Link>
                <Link className="add-product-btn" to="/add-product" title="Add Product">+</Link>
            </div>
        </header>

        {showSearch && (
            <div className="search-dropdown">
                <form className="header-search-form" onSubmit={handleSearch}>
                    <FiSearch className="search-dropdown-icon" />
                    <input
                        ref={inputRef}
                        type="text"
                        className="header-search-input"
                        placeholder="Search products, categories..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        aria-label="Search products"
                    />
                    <button type="submit" className="search-submit-btn">
                        Search
                    </button>
                    <button
                        type="button"
                        className="header-search-clear"
                        onClick={handleClose}
                        aria-label="Close search"
                    >
                        <FiX />
                    </button>
                </form>
            </div>
        )}
        </>
    )
}

export default Header;