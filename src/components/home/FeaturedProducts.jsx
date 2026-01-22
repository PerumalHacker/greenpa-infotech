import React, { useState, useEffect } from 'react';
import ProductCard from '../products/ProductCard';
import { productsAPI } from '../../services/api.service';

const FeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                setLoading(true);
                // Fetch featured products only
                const response = await productsAPI.getAll({ isFeatured: true, limit: 6 });
                setProducts(response.data.products || []);
            } catch (err) {
                console.error('Error fetching featured products:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    if (loading) {
        return (
            <section className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <p>Loading products...</p>
            </section>
        );
    }

    if (!products.length) {
        return null; // Don't show section if no products
    }

    return (
        <section className="container" style={{ padding: '4rem 1rem' }}>
            <div className="section-header" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>Best Sellers</h2>
                <a href="/products" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>View All</a>
            </div>
            <div className="product-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '2rem'
            }}>
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedProducts;
