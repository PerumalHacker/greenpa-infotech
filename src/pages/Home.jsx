import React from 'react';
import HeroSection from '../components/home/HeroSection';
import CategoryGrid from '../components/home/CategoryGrid';
import FeaturedProducts from '../components/home/FeaturedProducts';
import ServicesSection from '../components/home/ServicesSection';
import chennaiWelcomeImg from '../assets/chennai-tech-welcome.png';
import gamingSetupImg from '../assets/gaming-setup.png';

const Home = () => {
    return (
        <div className="home-page">
            <HeroSection />

            {/* Cultural Connect & Service Priority Channel */}
            <section className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    alignItems: 'center'
                }}>
                    <div className="cultural-image-frame" style={{
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-xl)',
                        border: '4px solid var(--color-primary-light)'
                    }}>
                        <img
                            src={chennaiWelcomeImg}
                            alt="Chennai IT Services"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    </div>
                    <div className="cultural-content">
                        <span style={{
                            color: 'var(--color-primary)',
                            fontWeight: 'bold',
                            letterSpacing: '1px',
                            textTransform: 'uppercase'
                        }}>
                            Vanakkam Chennai! 🙏
                        </span>
                        <h2 style={{
                            fontSize: '2.5rem',
                            marginBottom: '1rem',
                            background: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            display: 'inline-block'
                        }}>
                            Tech Expertise. <br /> Traditional Values.
                        </h2>
                        <blockquote style={{
                            borderLeft: '4px solid var(--color-secondary)',
                            paddingLeft: '1rem',
                            fontStyle: 'italic',
                            background: 'var(--color-bg)',
                            padding: '1rem',
                            borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                            marginBottom: '1.5rem',
                            color: 'var(--color-text-light)'
                        }}>
                            "தரம் மற்றும் நம்பிக்கை" (Quality & Trust) - We bring world-class IT solutions to your doorstep, serving both <strong>Home & Office</strong> users across Chennai.
                        </blockquote>
                        <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            We specialize in more than just repairs. From setting up your <strong>Home Office</strong> to configuring complex <strong>Enterprise Servers, Switches, and Routers</strong>, Greenpa Infotech is your trusted neighborhood network expert.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="/services" className="btn btn-primary">Our Services</a>
                            <a href="/booking" className="btn btn-secondary">Book a Visit</a>
                        </div>
                    </div>
                </div>
            </section>

            <ServicesSection />

            {/* Tech Lifestyle / Video Section */}
            <section className="container" style={{ padding: '2rem 1rem' }}>
                <div style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    height: '400px',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    <img
                        src={gamingSetupImg}
                        alt="Ultimate Gaming Setup"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '3rem'
                    }}>
                        <div style={{
                            width: '60px',
                            height: '60px',
                            background: 'rgba(255,255,255,0.2)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem',
                            cursor: 'pointer',
                            border: '2px solid white'
                        }}>
                            <div style={{
                                width: 0,
                                height: 0,
                                borderTop: '10px solid transparent',
                                borderBottom: '10px solid transparent',
                                borderLeft: '16px solid white',
                                marginLeft: '4px'
                            }} />
                        </div>
                        <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Experience the Ultimate Setup</h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '600px' }}>
                            Watch how we transform ordinary spaces into high-performance gaming and productivity battle stations.
                        </p>
                    </div>
                </div>
            </section>

            <CategoryGrid />
            <FeaturedProducts />

            {/* Newsletter / CTA */}
            <section className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <div style={{
                    background: 'var(--color-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '3rem',
                    color: 'white'
                }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white' }}>Ready for an Upgrade?</h2>
                    <p style={{ marginBottom: '2rem', color: '#9CA3AF' }}>Get the latest tech deals delivered to your inbox.</p>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                minWidth: '250px'
                            }}
                        />
                        <button className="btn btn-primary">Subscribe</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
