import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiShoppingCart, PiUser, PiMagnifyingGlass, PiMapPin, PiList, PiX } from 'react-icons/pi';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="navbar-top container">
                <div className="navbar-brand">
                    <Link to="/" className="logo">
                        <span className="logo-green">Green</span>pa
                    </Link>
                </div>

                <div className="search-bar">
                    <div className="location-selector">
                        <PiMapPin className="icon" />
                        <span>Chennai, IN</span>
                    </div>
                    <input type="text" placeholder="Search for computers, services..." />
                    <button className="search-btn">
                        <PiMagnifyingGlass />
                    </button>
                </div>

                <div className="navbar-actions">
                    <Link to="/cart" className="action-item">
                        <PiShoppingCart className="icon" />
                        <span className="badge">0</span>
                    </Link>
                    <Link to="/login" className="action-item">
                        <PiUser className="icon" />
                    </Link>
                    <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <PiX /> : <PiList />}
                    </button>
                </div>
            </div>

            <nav className={`navbar-bottom ${isMenuOpen ? 'open' : ''}`}>
                <div className="container">
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/category/computers">Computers</Link></li>
                        <li><Link to="/category/laptops">Laptops</Link></li>
                        <li><Link to="/category/printers">Printers</Link></li>
                        <li><Link to="/services">IT Services</Link></li>
                        <li><Link to="/category/accessories">Accessories</Link></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
