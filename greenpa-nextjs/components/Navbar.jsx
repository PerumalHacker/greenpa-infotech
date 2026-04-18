'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PiShoppingCart, PiUser, PiMagnifyingGlass, PiMapPin, PiList, PiX, PiCaretDown } from 'react-icons/pi';
import { motion, AnimatePresence } from 'framer-motion';
import categoriesData from '../data/categories.json';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
        setIsProductsDropdownOpen(false);
    }, [pathname]);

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
        <>
            <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-top container">
                    <div className="navbar-brand">
                        <Link href="/" className="logo">
                            <span className="logo-green">Green</span>pa
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="navbar-center desktop-only">
                        <ul className="nav-links">
                            <li><Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link></li>

                            <li
                                className="dropdown"
                                onMouseEnter={() => setIsProductsDropdownOpen(true)}
                                onMouseLeave={() => setIsProductsDropdownOpen(false)}
                            >
                                <Link href="/products" className={`dropdown-toggle ${pathname.startsWith('/products') || pathname.startsWith('/category') ? 'active' : ''}`}>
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
                                            <Link href="/products" className="dropdown-item">All Products</Link>
                                            <div className="dropdown-divider"></div>
                                            {categoriesData.map((category) => (
                                                <Link
                                                    key={category.id}
                                                    href={`/category/${category.slug}`}
                                                    className="dropdown-item"
                                                >
                                                    {category.name}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </li>

                            <li><Link href="/services" className={pathname === '/services' ? 'active' : ''}>IT Services</Link></li>
                            <li><Link href="/booking" className={pathname === '/booking' ? 'active' : ''}>Book Service</Link></li>
                            <li><Link href="/about" className={pathname === '/about' ? 'active' : ''}>About Us</Link></li>
                            <li><Link href="/faq" className={pathname === '/faq' ? 'active' : ''}>FAQs</Link></li>
                        </ul>
                    </nav>

                    <div className="navbar-actions">
                        <Link href="/cart" className="action-item cart-icon">
                            <PiShoppingCart className="icon" />
                            <span className="badge">0</span>
                        </Link>

                        {/* Login functionality temporarily hidden for deployment */}
                        {false && (
                            <Link href="/login" className="action-item login-btn">
                                <PiUser className="icon" />
                                <span>Login</span>
                            </Link>
                        )}

                        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <PiX /> : <PiList />}
                        </button>
                    </div>
                </div>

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
                                    <li><Link href="/">Home</Link></li>
                                    <li><Link href="/products">Products</Link></li>
                                    <li><Link href="/services">IT Services</Link></li>
                                    <li><Link href="/booking">Book Service</Link></li>
                                    <li><Link href="/about">About Us</Link></li>
                                    <li><Link href="/faq">FAQs</Link></li>
                                </ul>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <style jsx global>{`
                .navbar {
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(12px);
                    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
                    transition: all 0.3s ease;
                }

                .navbar.scrolled {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
                    border-bottom: 1px solid rgba(0, 0, 0, 0.02);
                }

                .navbar.scrolled .navbar-top {
                    padding-top: 0.75rem;
                    padding-bottom: 0.75rem;
                }

                .navbar-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-top: 1rem;
                    padding-bottom: 1rem;
                    gap: 2rem;
                    transition: padding 0.3s ease;
                }

                .logo {
                    font-size: 1.75rem;
                    font-weight: 800;
                    letter-spacing: -0.05em;
                    color: #1f2937;
                    display: flex;
                    align-items: center;
                    text-decoration: none;
                    flex-shrink: 0;
                }

                .logo-green {
                    color: #10b981;
                }

                .navbar-center {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                }

                .navbar-actions {
                    display: flex;
                    align-items: center;
                    gap: 1.25rem;
                    flex-shrink: 0;
                }

                .action-item {
                    position: relative;
                    font-size: 1.6rem;
                    color: #4b5563;
                    transition: all 0.2s;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0.25rem;
                    text-decoration: none;
                }

                .action-item:hover {
                    color: #10b981;
                    transform: translateY(-1px);
                }

                .login-btn {
                    font-size: 0.95rem;
                    font-weight: 600;
                    color: #1f2937;
                    border: 1px solid #e5e7eb;
                    padding: 0.5rem 1rem;
                    border-radius: 9999px;
                    transition: all 0.2s;
                }

                .login-btn:hover {
                    border-color: #10b981;
                    background: rgba(16, 185, 129, 0.05);
                    color: #10b981;
                    transform: translateY(-1px);
                }

                .login-btn .icon {
                    font-size: 1.2rem;
                }

                .badge {
                    position: absolute;
                    top: -2px;
                    right: -2px;
                    background: #ef4444;
                    color: white;
                    font-size: 0.7rem;
                    font-weight: bold;
                    height: 18px;
                    width: 18px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid white;
                }

                .mobile-menu-btn {
                    display: none;
                    font-size: 1.75rem;
                    color: #1f2937;
                    padding: 0.25rem;
                    background: none;
                    border: none;
                    cursor: pointer;
                }

                .nav-links {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    align-items: center;
                }

                .nav-links li {
                    position: relative;
                }

                .nav-links a,
                .dropdown-toggle {
                    font-size: 0.95rem;
                    font-weight: 500;
                    color: #1f2937;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    position: relative;
                    padding: 0.25rem 0;
                    transition: color 0.2s;
                }

                .nav-links a::after,
                .dropdown-toggle::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: 0;
                    left: 0;
                    background-color: #10b981;
                    transition: width 0.3s ease;
                }

                .nav-links a:hover::after,
                .dropdown-toggle:hover::after,
                .nav-links a.active::after {
                    width: 100%;
                }

                .nav-links a:hover,
                .dropdown-toggle:hover {
                    color: #10b981;
                }

                .dropdown {
                    position: relative;
                    height: 100%;
                    display: flex;
                    align-items: center;
                }

                .dropdown-menu {
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    transform-origin: top center;
                    background: white;
                    min-width: 220px;
                    border-radius: 12px;
                    box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.15);
                    padding: 0.5rem;
                    margin-top: 0.75rem;
                    z-index: 1001;
                    border: 1px solid rgba(0, 0, 0, 0.04);
                }

                .dropdown-menu::before {
                    content: '';
                    position: absolute;
                    top: -6px;
                    left: 50%;
                    transform: translateX(-50%) rotate(45deg);
                    width: 12px;
                    height: 12px;
                    background: white;
                    border-left: 1px solid rgba(0, 0, 0, 0.04);
                    border-top: 1px solid rgba(0, 0, 0, 0.04);
                    z-index: -1;
                }

                .dropdown-item {
                    display: block;
                    padding: 0.6rem 1rem;
                    color: #4b5563;
                    text-decoration: none;
                    font-size: 0.9rem;
                    border-radius: 8px;
                    margin-bottom: 2px;
                    transition: all 0.2s;
                    width: 100%;
                    text-align: left;
                }

                .dropdown-item:hover {
                    background: #f0fdf4;
                    color: #10b981;
                    transform: translateX(4px);
                }

                .dropdown-item::after {
                    display: none;
                }

                .dropdown-divider {
                    height: 1px;
                    background: #f3f4f6;
                    margin: 0.5rem 0;
                }

                .mobile-nav {
                    background: white;
                    border-top: 1px solid #e5e7eb;
                    overflow: hidden;
                }

                .mobile-nav-links {
                    list-style: none;
                    padding: 1rem 0;
                    margin: 0;
                }

                .mobile-nav-links li {
                    border-bottom: 1px solid #f3f4f6;
                }

                .mobile-nav-links li:last-child {
                    border-bottom: none;
                }

                .mobile-nav-links a {
                    display: block;
                    padding: 1rem;
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: #1f2937;
                    text-decoration: none;
                    transition: all 0.2s;
                }

                .mobile-nav-links a:hover {
                    background: #f9fafb;
                    color: #10b981;
                    padding-left: 1.25rem;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }

                @media (max-width: 768px) {
                    .mobile-menu-btn {
                        display: block;
                    }

                    .navbar-center {
                        display: none;
                    }

                    .navbar-actions {
                        gap: 0.75rem;
                    }

                    .login-btn span {
                        display: none;
                    }

                    .login-btn {
                        padding: 0.5rem;
                        border: none;
                    }
                }
            `}</style>
        </>
    );
};

export default Navbar;
