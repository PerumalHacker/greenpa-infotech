import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { PiShoppingCart, PiUser, PiMagnifyingGlass, PiMapPin, PiList, PiX, PiCaretDown, PiSignOut } from 'react-icons/pi';
import { useAuth } from '../../context/AuthContext';
import { productsAPI } from '../../services/api.service';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [scrolled, setScrolled] = useState(false);

    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
        setIsProductsDropdownOpen(false);
        setIsUserDropdownOpen(false);
    }, [location]);

    // Fetch product categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await productsAPI.getCategories();
                setCategories(response.data.categories || []);
            } catch (err) {
                console.error('Error fetching categories:', err);
            }
        };
        fetchCategories();
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const dropdownVariants = {
        hidden: { opacity: 0, y: -10, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } }
    };

    const mobileMenuVariants = {
        hidden: { opacity: 0, height: 0 },
        visible: { opacity: 1, height: 'auto', transition: { duration: 0.3 } },
        exit: { opacity: 0, height: 0, transition: { duration: 0.2 } }
    };

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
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
                    <Link to="/cart" className="action-item cart-icon">
                        <PiShoppingCart className="icon" />
                        <span className="badge">0</span>
                    </Link>

                    {isAuthenticated() ? (
                        <div
                            className="user-dropdown-container"
                            onMouseEnter={() => setIsUserDropdownOpen(true)}
                            onMouseLeave={() => setIsUserDropdownOpen(false)}
                        >
                            <button className="action-item user-btn">
                                <PiUser className="icon" />
                                <span className="user-name">{user?.name?.split(' ')[0]}</span>
                                <PiCaretDown style={{ transition: 'transform 0.2s', transform: isUserDropdownOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                            </button>

                            <AnimatePresence>
                                {isUserDropdownOpen && (
                                    <motion.div
                                        className="dropdown-menu user-dropdown"
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        variants={dropdownVariants}
                                    >
                                        <div className="dropdown-header">
                                            <strong>{user?.name}</strong>
                                            <span>{user?.email}</span>
                                        </div>
                                        <Link to="/profile" className="dropdown-item">My Profile</Link>
                                        <Link to="/my-bookings" className="dropdown-item">My Bookings</Link>
                                        {user?.role === 'admin' && (
                                            <Link to="/admin" className="dropdown-item admin-link">Admin Dashboard</Link>
                                        )}
                                        <button onClick={handleLogout} className="dropdown-item logout-btn">
                                            <PiSignOut /> Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link to="/login" className="action-item login-btn">
                            <PiUser className="icon" />
                            <span>Login</span>
                        </Link>
                    )}

                    <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <PiX /> : <PiList />}
                    </button>
                </div>
            </div>

            <nav className="navbar-bottom desktop-only">
                <div className="container">
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>

                        {/* Products Dropdown */}
                        <li
                            className="dropdown"
                            onMouseEnter={() => setIsProductsDropdownOpen(true)}
                            onMouseLeave={() => setIsProductsDropdownOpen(false)}
                        >
                            <Link to="/products" className="dropdown-toggle">
                                Products <PiCaretDown style={{ marginLeft: '4px', fontSize: '0.8em' }} />
                            </Link>
                            <AnimatePresence>
                                {isProductsDropdownOpen && (
                                    <motion.div
                                        className="dropdown-menu"
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        variants={dropdownVariants}
                                    >
                                        <Link to="/products" className="dropdown-item">All Products</Link>
                                        <div className="dropdown-divider"></div>
                                        {categories.map((cat) => (
                                            <Link
                                                key={cat}
                                                to={`/category/${cat}`}
                                                className="dropdown-item"
                                            >
                                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </li>

                        <li><Link to="/services">IT Services</Link></li>
                        <li><Link to="/booking">Book Service</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                    </ul>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="mobile-nav"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={mobileMenuVariants}
                    >
                        <div className="container">
                            <ul className="mobile-nav-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/products">Products</Link></li>
                                <li><Link to="/services">IT Services</Link></li>
                                <li><Link to="/booking">Book Service</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/faq">FAQs</Link></li>
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
