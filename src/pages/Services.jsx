import React from 'react';
import { services } from '../data/mockData';
import { PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse } from 'react-icons/pi';

// Map icon strings to components
const iconMap = {
    'wrench': PiWrench,
    'calendar': PiCalendarCheck,
    'hard-drive': PiHardDrives,
    'globe': PiGlobe,
    'house': PiHouse
};

const Services = () => {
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
                        <div key={service.id} className="card service-card">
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
                                {service.desc}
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
                                    {service.price}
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
