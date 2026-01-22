import React from 'react';
import { motion } from 'framer-motion';
import { PiArrowRight, PiCalendarCheck } from 'react-icons/pi';
import './HeroSection.css';

import heroImage from '../../assets/hero-tech.png';

const HeroSection = () => {
    return (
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
                        Specialized support for Computers, Laptops, Servers, and Networking.
                        From annual maintenance to complex enterprise setups, we handle it all.
                    </p>
                    <div className="hero-actions">
                        <a href="/services" className="btn btn-primary">
                            Explore Services <PiArrowRight style={{ marginLeft: '8px' }} />
                        </a>
                        <a href="/products" className="btn btn-secondary">
                            Shop Products
                        </a>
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
                    <img
                        src={heroImage}
                        alt="Premium Tech Devices"
                        className="hero-img"
                    />

                    {/* Floating Cards */}
                    <motion.div
                        className="floating-card card-1"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                        <span>⚡ Fast Delivery</span>
                    </motion.div>

                    <motion.div
                        className="floating-card card-2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    >
                        <span>🛡️ 1 Year Warranty</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
