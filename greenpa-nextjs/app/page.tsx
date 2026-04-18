'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PiArrowRight, PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse, PiStar } from 'react-icons/pi';
import categoriesData from '../data/categories.json';
import productsData from '../data/products.json';
import servicesData from '../data/services.json';

export default function HomePage() {
  const featuredProducts = productsData.filter(p => p.badge).slice(0, 4);

  const getServiceIcon = (iconName: string) => {
    const icons: any = {
      wrench: PiWrench,
      calendar: PiCalendarCheck,
      'hard-drive': PiHardDrives,
      globe: PiGlobe,
      house: PiHouse,
    };
    const Icon = icons[iconName] || PiWrench;
    return <Icon size={32} />;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-badge">Trusted by 5000+ Businesses in Chennai</span>
            <h1>
              Expert IT Solutions <br />
              <span className="text-gradient">For Home & Office</span>
            </h1>
            <p>
              Chennai's #1 specialized support for Computers, Laptops, Servers, and Networking.
              From annual maintenance to complex enterprise setups, we handle it all.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="btn btn-primary">
                Explore Services <PiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
              <Link href="/products" className="btn btn-secondary">
                Shop Products
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>10k+</strong> Projects
              </div>
              <div className="stat-item">
                <strong>2hr</strong> Response
              </div>
              <div className="stat-item">
                <strong>4.9/5</strong> Rating
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="visual-circle"></div>
            <div className="hero-img-wrapper">
              <img
                src="/hero-tech.png"
                alt="Premium Tech Devices"
                className="hero-img"
              />
            </div>

            <div className="floating-cards">
              <motion.div
                className="floating-card card-fast"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <span className="card-icon">⚡</span>
                <span className="card-text">Fast Delivery</span>
              </motion.div>

              <motion.div
                className="floating-card card-warranty"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              >
                <span className="card-icon">🛡️</span>
                <span className="card-text">1 Year Warranty</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cultural Connect & Service Priority Channel */}
      <section className="cultural-section">
        <div className="container">
          <div className="cultural-grid">
            <div className="cultural-image-frame">
              <img
                src="/chennai-tech-welcome.png"
                alt="Chennai IT Services"
                className="cultural-image"
              />
            </div>
            <div className="cultural-content">
              <span className="cultural-badge">Vanakkam Chennai! 🙏</span>
              <h2 className="cultural-title">
                Tech Expertise. <br />Traditional Values.
              </h2>
              <blockquote className="cultural-quote">
                "தரம் & நம்பிக்கை" (Quality & Trust) - We bring world-class IT solutions to your doorstep, serving both <strong>Home & Office</strong> users across Chennai.
              </blockquote>
              <p className="cultural-text">
                We specialize in more than just repairs. From setting up your <strong>Home Office</strong> to configuring complex <strong>Enterprise Servers, Switches, and Routers</strong>, Greenpa Infotech is your trusted neighborhood network expert.
              </p>
              <div className="cultural-actions">
                <Link href="/services" className="btn btn-primary">Our Services</Link>
                <Link href="/booking" className="btn btn-secondary">Book a Visit</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our IT Services</h2>
          <div className="services-grid">
            {servicesData.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  {getServiceIcon(service.icon)}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="service-price">{service.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Lifestyle / Video Section */}
      <section className="gaming-section">
        <div className="container">
          <div className="gaming-showcase">
            <img
              src="/gaming-setup.png"
              alt="Ultimate Gaming Setup"
              className="gaming-image"
            />
            <div className="gaming-overlay">
              <div className="play-button">
                <div className="play-icon"></div>
              </div>
              <h2>Experience the Ultimate Setup</h2>
              <p>
                Watch how we transform ordinary spaces into high-performance gaming and productivity battle stations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="category-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {categoriesData.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="category-card"
                style={{ borderTopColor: category.color }}
              >
                <div className="category-icon" style={{ background: `${category.color}20` }}>
                  <span style={{ color: category.color, fontSize: '2rem' }}>
                    {category.slug === 'computers' && '🖥️'}
                    {category.slug === 'laptops' && '💻'}
                    {category.slug === 'printers' && '🖨️'}
                    {category.slug === 'accessories' && '🔧'}
                    {category.slug === 'services' && '⚙️'}
                  </span>
                </div>
                <h3>{category.name}</h3>
                <p>{category.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link href="/products" className="view-all">View All →</Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    <PiStar className="star-filled" />
                    <span>{product.rating}</span>
                    <span className="reviews">({product.reviews} reviews)</span>
                  </div>
                  <div className="product-footer">
                    <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
                    <button className="btn-add-cart">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-box">
            <h2>Ready for an Upgrade?</h2>
            <p>Get the latest tech deals delivered to your inbox.</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
          padding: 6rem 0;
          position: relative;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 30% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(16, 185, 129, 0.15);
          color: #059669;
          padding: 0.625rem 1.25rem;
          border-radius: 30px;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .hero-content h1 {
          font-size: 3.5rem;
          font-weight: 900;
          color: #1f2937;
          margin-bottom: 1.5rem;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .text-gradient {
          background: linear-gradient(135deg, #10b981, #059669, #047857);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-content p {
          font-size: 1.125rem;
          color: #4b5563;
          margin-bottom: 2rem;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .btn {
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: all 0.3s;
          font-size: 1rem;
          border: none;
          cursor: pointer;
        }

        .btn-primary {
          background: linear-gradient(135deg, #10b981, #059669) !important;
          color: white !important;
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4) !important;
          border: none !important;
          padding: 1.1rem 2.2rem !important;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #059669, #047857) !important;
          transform: translateY(-4px) !important;
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.5) !important;
        }

        .btn-secondary {
          background: white !important;
          color: #059669 !important;
          border: 2px solid #10b981 !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
          padding: 1.1rem 2.2rem !important;
        }

        .btn-secondary:hover {
          background: #f0fdf4 !important;
          transform: translateY(-4px) !important;
          box-shadow: 0 6px 18px rgba(16, 185, 129, 0.2) !important;
          color: #047857 !important;
        }

        .hero-stats {
          display: flex;
          gap: 3rem;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .stat-item strong {
          color: #10b981;
          font-size: 2rem;
          font-weight: 800;
        }

        .hero-visual {
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-circle {
          position: absolute;
          width: 450px;
          height: 450px;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.1));
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: pulse 4s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
          50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.8; }
        }

        .hero-img-wrapper {
          position: relative;
          z-index: 2;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .hero-img {
          max-width: 100%;
          height: auto;
          display: block;
        }

        .floating-cards {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
        }

        .floating-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          padding: 0.8rem 1.25rem;
          border-radius: 16px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
          display: flex;
          align-items: center;
          gap: 0.6rem;
          border: 1px solid rgba(255, 255, 255, 0.4);
          pointer-events: auto;
          transition: transform 0.3s ease;
        }

        .floating-card:hover {
          transform: translateY(-5px) !important;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.18);
        }

        .card-fast {
          bottom: 20%;
          left: -12%;
        }

        .card-warranty {
          top: 20%;
          right: -12%;
        }

        .card-icon {
          font-size: 1.8rem;
          background: white;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.08);
        }

        .card-text {
          color: #1f2937;
        }

        /* Cultural Section */
        .cultural-section {
          padding: 4rem 0;
          background: white;
        }

        .cultural-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
          align-items: center;
        }

        .cultural-image-frame {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          border: 4px solid #dcfce7;
        }

        .cultural-image {
          width: 100%;
          height: auto;
          display: block;
        }

        .cultural-badge {
          color: #10b981;
          font-weight: bold;
          letter-spacing: 1px;
          text-transform: uppercase;
          display: block;
          margin-bottom: 1rem;
        }

        .cultural-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(to right, #10b981, #059669);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
          font-weight: 900;
        }

        .cultural-quote {
          border-left: 4px solid #059669;
          padding-left: 1rem;
          font-style: italic;
          background: #f9fafb;
          padding: 1rem;
          border-radius: 0 8px 8px 0;
          margin-bottom: 1.5rem;
          color: #6b7280;
          line-height: 1.7;
        }

        .cultural-text {
          margin-bottom: 1.5rem;
          line-height: 1.6;
          color: #4b5563;
        }

        .cultural-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        /* Services Section */
        .services-section {
          padding: 5rem 0;
          background: linear-gradient(to bottom, #f9fafb, white);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          border-left: 5px solid #10b981;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
          border-left-width: 7px;
        }

        .service-icon {
          color: #10b981;
          margin-bottom: 1.5rem;
        }

        .service-card h3 {
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
          color: #1f2937;
          font-weight: 800;
        }

        .service-card p {
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        .service-price {
          color: #10b981;
          font-weight: 800;
          font-size: 1.1rem;
        }

        /* Gaming Section */
        .gaming-section {
          padding: 2rem 0;
          background: white;
        }

        .gaming-showcase {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 400px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }

        .gaming-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gaming-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 3rem;
          color: white;
        }

        .play-button {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          cursor: pointer;
          border: 2px solid white;
          transition: all 0.3s;
        }

        .play-button:hover {
          background: rgba(255,255,255,0.3);
          transform: scale(1.1);
        }

        .play-icon {
          width: 0;
          height: 0;
          border-top: 10px solid transparent;
          border-bottom: 10px solid transparent;
          border-left: 16px solid white;
          margin-left: 4px;
        }

        .gaming-overlay h2 {
          color: white;
          margin-bottom: 0.5rem;
          font-size: 2rem;
        }

        .gaming-overlay p {
          color: rgba(255,255,255,0.9);
          max-width: 600px;
          line-height: 1.6;
        }

        /* Category Section */
        .category-section {
          padding: 5rem 0;
          background: white;
        }

        .section-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 800;
          color: #1f2937;
          margin-bottom: 3rem;
          letter-spacing: -0.01em;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
        }

        .category-card {
          background: white;
          padding: 2.5rem 2rem;
          border-radius: 16px;
          text-align: center;
          border-top: 4px solid transparent;
          text-decoration: none;
          color: inherit;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          position: relative;
          overflow: hidden;
        }

        .category-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, transparent, rgba(16, 185, 129, 0.03));
          opacity: 0;
          transition: opacity 0.3s;
        }

        .category-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
        }

        .category-card:hover::before {
          opacity: 1;
        }

        .category-icon {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          position: relative;
          z-index: 1;
        }

        .category-card h3 {
          font-size: 1.35rem;
          margin-bottom: 0.5rem;
          color: #1f2937;
          font-weight: 700;
        }

        .category-card p {
          color: #6b7280;
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* Featured Products */
        .featured-section {
          padding: 5rem 0;
          background: linear-gradient(to bottom, #f9fafb, white);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }

        .view-all {
          color: #10b981;
          text-decoration: none;
          font-weight: 700;
          font-size: 1.05rem;
          transition: all 0.2s;
        }

        .view-all:hover {
          color: #059669;
          transform: translateX(5px);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
          gap: 2rem;
        }

        .product-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border: 1px solid #f3f4f6;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .product-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 0.375rem 1rem;
          border-radius: 25px;
          font-size: 0.75rem;
          font-weight: 700;
          z-index: 1;
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }

        .product-image {
          width: 100%;
          height: 220px;
          overflow: hidden;
          background: linear-gradient(135deg, #f9fafb, #f3f4f6);
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        .product-info {
          padding: 1.5rem;
        }

        .product-info h3 {
          font-size: 1.1rem;
          margin-bottom: 0.75rem;
          color: #1f2937;
          font-weight: 700;
          line-height: 1.4;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .star-filled {
          color: #fbbf24;
        }

        .product-rating span {
          color: #4b5563;
          font-weight: 600;
        }

        .reviews {
          color: #9ca3af;
          font-size: 0.875rem;
          margin-left: 0.25rem;
        }

        .product-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price {
          font-size: 1.5rem;
          font-weight: 800;
          color: #10b981;
        }

        .btn-add-cart {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          padding: 0.625rem 1.25rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.2s;
          font-size: 0.9rem;
        }

        .btn-add-cart:hover {
          background: linear-gradient(135deg, #059669, #047857);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        /* Newsletter Section */
        .newsletter-section {
          padding: 4rem 0;
          background: white;
        }

        .newsletter-box {
          background: #1f2937;
          border-radius: 16px;
          padding: 3rem;
          color: white;
          text-align: center;
        }

        .newsletter-box h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
          color: white;
        }

        .newsletter-box p {
          margin-bottom: 2rem;
          color: #9ca3af;
        }

        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .newsletter-input {
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          border: none;
          min-width: 250px;
          font-size: 1rem;
        }

        .newsletter-input:focus {
          outline: 2px solid #10b981;
          outline-offset: 2px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-visual {
            display: none;
          }

          .hero-content h1 {
            font-size: 2.5rem;
          }

          .category-grid {
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          }

          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          }

          .cultural-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .hero-content h1 {
            font-size: 2rem;
          }

          .hero-actions {
            flex-direction: column;
          }

          .btn {
            width: 100%;
            justify-content: center;
          }

          .hero-stats {
            gap: 1.5rem;
          }

          .newsletter-form {
            flex-direction: column;
            align-items: center;
          }

          .newsletter-input {
            width: 100%;
            max-width: 400px;
          }
        }
      `}</style>
    </div>
  );
}
