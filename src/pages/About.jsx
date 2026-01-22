import React from 'react';
import { PiMapPin, PiPhone, PiEnvelope, PiClock } from 'react-icons/pi';

const About = () => {
    return (
        <div className="about-page container" style={{ padding: '4rem 1rem' }}>
            {/* Hero Section */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
                    About Greenpa Infotech
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                    Your Trusted Partner for IT Sales & Services in Chennai
                </p>
            </div>

            {/* Story Section */}
            <div style={{ maxWidth: '900px', margin: '0 auto 4rem' }}>
                <div className="card" style={{ padding: '2.5rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Our Story</h2>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '1rem' }}>
                        Greenpa Infotech was founded with a simple mission: to provide reliable, affordable, and
                        professional IT services and products to everyone in Chennai. Since our inception, we have
                        served thousands of satisfied customers, from individual home users to large enterprises.
                    </p>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '1rem' }}>
                        With years of experience in the IT industry, our team of certified technicians brings
                        expertise in computer repairs, networking solutions, and IT consultation. We pride ourselves
                        on our quick turnaround time, transparent pricing, and exceptional customer service.
                    </p>
                    <p style={{ color: '#666', lineHeight: '1.8' }}>
                        Whether you need a simple laptop repair or complete office IT infrastructure setup,
                        Greenpa Infotech is your one-stop solution for all IT needs.
                    </p>
                </div>
            </div>

            {/* Values Section */}
            <div style={{ marginBottom: '4rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>Our Core Values</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {[
                        {
                            title: 'Quality Service',
                            desc: 'We never compromise on the quality of our work. Every repair and installation meets the highest standards.'
                        },
                        {
                            title: 'Transparency',
                            desc: 'Clear pricing, honest diagnostics, and no hidden charges. You always know what you\'re paying for.'
                        },
                        {
                            title: 'Customer First',
                            desc: 'Your satisfaction is our priority. We go the extra mile to ensure you\'re happy with our service.'
                        },
                        {
                            title: 'Expertise',
                            desc: 'Our certified technicians have years of experience and stay updated with the latest technology trends.'
                        }
                    ].map((value, index) => (
                        <div key={index} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                                {value.title}
                            </h3>
                            <p style={{ color: '#666', lineHeight: '1.6' }}>
                                {value.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact Info Section */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
                padding: '3rem 2rem',
                borderRadius: '12px'
            }}>
                <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>Visit Us</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <PiMapPin style={{ fontSize: '2rem', color: 'var(--color-primary)', flexShrink: 0 }} />
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Address</h4>
                            <p style={{ color: '#666' }}>
                                123 T Nagar, Chennai<br />
                                Tamil Nadu - 600017
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <PiPhone style={{ fontSize: '2rem', color: 'var(--color-primary)', flexShrink: 0 }} />
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Phone</h4>
                            <p style={{ color: '#666' }}>
                                +91 98765 43210<br />
                                +91 98765 43211
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <PiEnvelope style={{ fontSize: '2rem', color: 'var(--color-primary)', flexShrink: 0 }} />
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Email</h4>
                            <p style={{ color: '#666' }}>
                                info@greenpainfotech.com<br />
                                support@greenpainfotech.com
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <PiClock style={{ fontSize: '2rem', color: 'var(--color-primary)', flexShrink: 0 }} />
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Business Hours</h4>
                            <p style={{ color: '#666' }}>
                                Mon - Sat: 9:00 AM - 7:00 PM<br />
                                Sunday: Closed
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
