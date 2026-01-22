import React from 'react';
import { PiShoppingCart, PiHeart, PiStarFill } from 'react-icons/pi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <img src={product.image} alt={product.name} />
                <div className="product-actions-overlay">
                    <button className="action-btn" title="Add to Cart"><PiShoppingCart /></button>
                    <button className="action-btn" title="Wishlist"><PiHeart /></button>
                </div>
            </div>
            <div className="product-info">
                <div className="product-rating">
                    <PiStarFill className="star-icon" />
                    <span>{product.rating}</span>
                    <span className="reviews">({product.reviews})</span>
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
