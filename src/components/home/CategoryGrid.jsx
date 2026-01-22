import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../../data/mockData';
import './CategoryGrid.css';

const CategoryGrid = () => {
    return (
        <section className="category-section container">
            <div className="section-header">
                <h2>Browse by Category</h2>
                <a href="/categories" className="view-all">View All</a>
            </div>

            <div className="category-grid">
                {categories.map((cat, index) => (
                    <motion.div
                        key={cat.id}
                        className="category-card"
                        whileHover={{ y: -5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="cat-icon-wrapper" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
                            <cat.icon size={32} />
                        </div>
                        <h3>{cat.name}</h3>
                        <p>{cat.count} Items</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;
