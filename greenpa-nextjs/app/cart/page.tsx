'use client';

export default function CartPage() {
  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <span className="cart-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <a href="/products" className="btn-shop">Shop Now</a>
        </div>
      </div>

      <style jsx>{`
        .cart-page {
          padding: 3rem 0;
          min-height: 60vh;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1f2937;
          margin-bottom: 2rem;
        }

        .empty-cart {
          text-align: center;
          padding: 4rem 2rem;
          background: #f9fafb;
          border-radius: 12px;
        }

        .cart-icon {
          font-size: 5rem;
          display: block;
          margin-bottom: 1rem;
        }

        .empty-cart h2 {
          font-size: 1.5rem;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .empty-cart p {
          color: #6b7280;
          margin-bottom: 2rem;
        }

        .btn-shop {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 0.875rem 1.75rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s;
        }

        .btn-shop:hover {
          background: #059669;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}
