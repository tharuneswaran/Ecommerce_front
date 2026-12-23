import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const categories = [
    {
        title: "Watch",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgnv99EKH62I8yK2Ldt7iEXxubwnBIYZCcAosPMaQM37byVtRXa3EwWyM&s=10",
        link: "/category",
    },
    {
        title: "Headphones",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf9sV-i1dmNJBp7cmXFIF9bJxIEOIlQI0kcmVD6-VJBXAUyHaTsGjh9tvi&s=10",
        link: "/category",
    },
    {
        title: "Backpack",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ0riwONy7-MejmKw5lJcRMAzYVqi-024_b4vhtOieZBLo4-CD0QR3GedRc6fYmg70ZMQaVaVny9_JJa5yfp8trGpdkK5sezyAMn7YgXI7PSwn-S1a8vHLrt20ZZoGXMroPfamdV94&usqp=CAc",
        link: "/category",
    },
    {
        title: "Hoodie",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH9B4Tr9j0zwaGOF221TR_OINv1imi6FpTrITlTiDMRA&s=10",
        link: "/category",
    },
    {
        title: "Luxury Perfume",
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTRR1fp5-SqYZSS0jCClfjMpI2fxtquJg5Lj9kggMNS-c0LeZQuyn_7eErum1xtYZgmZ4kZc8q9KCa4pROuv8LLadOm60ziJk4afV9uYFftjlA3OXs3eadLPJR2hytXanszVZUMgQ&usqp=CAc",
        link: "/category",
    },
    {
        title: "Casual Cap",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStQycqqpIvhORIQmFgB4wFi9QiNjTPYZIM9n6HCqFdIk727GAje-P4nb0T&s=10",
        link: "/category",
    },
    {
        title: "Leather Belt",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDlVl3H52s6me_gssFDKO8cIXAQkirgHC16lcbyo0k6w&s=10",
        link: "/category",
    },
    {
        title: "Denim Jacket",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUGyFFhxjLrVGb3WYRVjd_PGrJHj_bAX0T7d0rmKbbRw&s=10",
        link: "/category",
    },
];

const Home = () => {
    return (
        <section className="trending-section">
            <h2 className="trending-title">Trending Category</h2>
            <div className="category-grid">
                {categories.map((item, index) => (
                    <Link to={item.link} className="category-card" key={index}>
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

export default Home;