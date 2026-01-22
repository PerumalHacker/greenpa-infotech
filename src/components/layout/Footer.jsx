import React from 'react';
import './Footer.css';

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
                                <li><a href="/shop/computers">Computers</a></li>
                                <li><a href="/shop/laptops">Laptops</a></li>
                                <li><a href="/shop/accessories">Accessories</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3>Support</h3>
                            <ul>
                                <li><a href="/contact">Contact Us</a></li>
                                <li><a href="/services">Service Center</a></li>
                                <li><a href="#">Warranty Policy</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {(new Date().getFullYear())} Greenpa Infotech. Proudly serving Chennai.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
