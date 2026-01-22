import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
    // This is a placeholder for the Cart page
    // In a real app, you'd access the cart state from context or local storage
    const cartItems = [];

    return (
        <div className="container" style={{ padding: '4rem 1rem', minHeight: '60vh' }}>
            <h1 className="text-gradient" style={{ marginBottom: '2rem' }}>Your Cart</h1>

            {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Your cart is currently empty.
                    </p>
                    <Link to="/products" className="btn btn-primary">
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div>
                    {/* Cart items list would go here */}
                    <p>Items in cart...</p>
                </div>
            )}
        </div>
    );
};

export default Cart;
