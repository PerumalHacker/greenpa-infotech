'use client';

import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2>Greenpa Infotech</h2>
                        <p>Your Trusted Partner for IT Products & Services.</p>
                        <div style={{ marginTop: '1rem', color: '#9CA3AF' }}>
                            <p>No. 123, Anna Salai,</p>
                            <p>T. Nagar, Chennai - 600017</p>
                            <p style={{ marginTop: '0.5rem' }}>📞 +91 98765 43210</p>
                        </div>
                    </div>
                    <div className="footer-links">
                        <div>
                            <h3>Shop</h3>
                            <ul>
                                <li><Link href="/category/computers">Computers</Link></li>
                                <li><Link href="/category/laptops">Laptops</Link></li>
                                <li><Link href="/category/accessories">Accessories</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3>Support</h3>
                            <ul>
                                <li><Link href="/about">Contact Us</Link></li>
                                <li><Link href="/services">Service Center</Link></li>
                                <li><Link href="/faq">FAQs</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {(new Date().getFullYear())} Greenpa Infotech. Proudly serving Chennai.</p>
                </div>
            </div>

            <style jsx>{`
                .footer {
                    background: #1f2937;
                    color: white;
                    padding: 3rem 0 1rem;
                    margin-top: 4rem;
                }

                .footer-content {
                    display: grid;
                    grid-template-columns: 2fr 1fr;
                    gap: 3rem;
                    margin-bottom: 2rem;
                }

                .footer-brand h2 {
                    color: #10b981;
                    margin-bottom: 0.5rem;
                }

                .footer-brand p {
                    color: #d1d5db;
                    margin-bottom: 0.25rem;
                }

                .footer-links {
                    display: flex;
                    gap: 3rem;
                }

                .footer-links h3 {
                    color: #10b981;
                    margin-bottom: 1rem;
                    font-size: 1.1rem;
                }

                .footer-links ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }

                .footer-links li {
                    margin-bottom: 0.5rem;
                }

                .footer-links a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.2s;
                }

                .footer-links a:hover {
                    color: #10b981;
                }

                .footer-bottom {
                    border-top: 1px solid #374151;
                    padding-top: 1.5rem;
                    text-align: center;
                    color: #9ca3af;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }

                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }

                    .footer-links {
                        flex-direction: column;
                        gap: 2rem;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
