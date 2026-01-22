import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import { products, categories } from '../data/mockData';
import { PiFunnel, PiSortAscending, PiMagnifyingGlass } from 'react-icons/pi';
import './Shop.css';

const Shop = () => {
    const { categorySlug } = useParams();
    const navigate = useNavigate();

    // Derived state from URL or default
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOption, setSortOption] = useState('popular');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Sync URL param with internal category state
    useEffect(() => {
        if (categorySlug) {
            setSelectedCategory(categorySlug);
        } else {
            setSelectedCategory('All');
        }
    }, [categorySlug]);

    useEffect(() => {
        let result = [...products];

        // Filter by Category
        if (selectedCategory !== 'All') {
            // Match category slug logic from mockData
            // Note: mockData categories have slugs like 'computers', products have category 'computers'
            // We need to handle case-insensitivity or allow 'All'
            result = result.filter(p => p.category === selectedCategory.toLowerCase());
        }

        // Filter by Search
        if (searchQuery) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort
        switch (sortOption) {
            case 'price_low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price_high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result.reverse();
                break;
            default:
                result.sort((a, b) => b.reviews - a.reviews);
        }

        setFilteredProducts(result);
    }, [selectedCategory, searchQuery, sortOption]);

    const handleCategoryClick = (slug) => {
        if (slug === 'All') {
            navigate('/products');
        } else {
            navigate(`/category/${slug}`);
        }
    };

    return (
        <div className="shop-page container">
            <header className="shop-header">
                <div>
                    <h1>{selectedCategory === 'All' ? 'All Products' : categories.find(c => c.slug === selectedCategory)?.name || selectedCategory}</h1>
                    <p className="text-muted">{filteredProducts.length} items found</p>
                </div>

                <div className="shop-controls">
                    <div className="search-box">
                        <PiMagnifyingGlass className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <button
                        className="btn btn-secondary filter-toggle"
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                    >
                        <PiFunnel /> Filters
                    </button>

                    <div className="sort-box">
                        <span className="sort-label"><PiSortAscending /> Sort:</span>
                        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                            <option value="popular">Most Popular</option>
                            <option value="newest">Newest Arrivals</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                        </select>
                    </div>
                </div>
            </header>

            <div className="shop-layout">
                <aside className={`shop-sidebar ${isFilterOpen ? 'open' : ''}`}>
                    <div className="sidebar-section">
                        <h3>Categories</h3>
                        <ul>
                            <li
                                className={selectedCategory === 'All' ? 'active' : ''}
                                onClick={() => handleCategoryClick('All')}
                            >
                                All Products
                            </li>
                            {categories.filter(c => c.slug !== 'services').map(cat => (
                                <li
                                    key={cat.id}
                                    className={selectedCategory.toLowerCase() === cat.slug ? 'active' : ''}
                                    onClick={() => handleCategoryClick(cat.slug)}
                                >
                                    {cat.name}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h3>Price Range</h3>
                        {/* Mock Price Range - Visual Only for now */}
                        <div className="price-range-mock">
                            <input type="range" min="0" max="200000" className="w-full" />
                            <div className="range-labels">
                                <span>₹0</span>
                                <span>₹2,00,000+</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <main className="product-grid-area">
                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <h3>No products found</h3>
                            <p>Try adjusting your search or filters.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Shop;
