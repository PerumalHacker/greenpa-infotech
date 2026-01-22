import React from 'react';
import ProductCard from '../products/ProductCard';
import { products } from '../../data/mockData';

const FeaturedProducts = () => {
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
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedProducts;
