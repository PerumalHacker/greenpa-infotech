import React, { useState, useEffect } from 'react';
import { servicesAPI } from '../services/api.service';
import { PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse, PiToolbox, PiLaptop, PiPrinter } from 'react-icons/pi';

// Map icon strings to components
const iconMap = {
    'FaTools': PiToolbox,
    'FaLaptop': PiLaptop,
    'FaNetworkWired': PiGlobe,
    'FaPrint': PiPrinter,
    'FaUserTie': PiHouse,
    'FaDatabase': PiHardDrives,
    'wrench': PiWrench,
    'calendar': PiCalendarCheck,
    'hard-drive': PiHardDrives,
    'globe': PiGlobe,
    'house': PiHouse
};

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                const response = await servicesAPI.getAll();
                setServices(response.data.services || []);
                setError(null);
            } catch (err) {
                console.error('Error fetching services:', err);
                setError('Failed to load services. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h2>Loading services...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', color: '#ef4444' }}>
                <h2>Error</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
                    Professional IT Services
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                    Expert repairs, maintenance, and setup at your doorstep.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {services.map((service) => {
                    const IconComponent = iconMap[service.icon] || PiWrench;

                    return (
                        <div key={service._id} className="card service-card">
                            <div style={{
                                color: 'var(--color-primary)',
                                fontSize: '2.5rem',
                                marginBottom: '1rem',
                                background: 'rgba(16, 185, 129, 0.1)',
                                width: 'fit-content',
                                padding: '1rem',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <IconComponent />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', minHeight: '3rem' }}>
                                {service.description}
                            </p>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginTop: 'auto',
                                paddingTop: '1rem',
                                borderTop: '1px solid var(--color-border)'
                            }}>
                                <span style={{ fontWeight: '600', color: 'var(--color-secondary)' }}>
                                    ₹{service.price.min} - ₹{service.price.max}
                                </span>
                                <a href="/booking" className="btn btn-sm btn-outline-primary">Book Now</a>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Services;
