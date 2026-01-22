import React from 'react';
import { PiShoppingCart, PiHeart, PiStarFill } from 'react-icons/pi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    // Handle both mock data format and MongoDB format
    const image = product.images?.[0]?.url || product.image || 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=No+Image';
    const rating = product.rating || 0;
    const reviewCount = product.reviewCount || product.reviews || 0;
    const badge = product.isFeatured ? 'Featured' : product.badge;

    return (
        <div className="product-card">
            <div className="product-image">
                {badge && <span className="product-badge">{badge}</span>}
                <img src={image} alt={product.name} />
                <div className="product-actions-overlay">
                    <button className="action-btn" title="Add to Cart"><PiShoppingCart /></button>
                    <button className="action-btn" title="Wishlist"><PiHeart /></button>
                </div>
            </div>
            <div className="product-info">
                <div className="product-rating">
                    <PiStarFill className="star-icon" />
                    <span>{rating.toFixed(1)}</span>
                    <span className="reviews">({reviewCount})</span>
                </div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">
                    <span className="currency">₹</span>
                    {product.price.toLocaleString('en-IN')}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
