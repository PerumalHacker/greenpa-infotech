import React from 'react';
import { services } from '../../data/mockData';
import { PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse } from 'react-icons/pi';
import './ServicesSection.css';

// Map icon strings to components
const iconMap = {
    'wrench': PiWrench,
    'calendar': PiCalendarCheck,
    'hard-drive': PiHardDrives,
    'globe': PiGlobe,
    'house': PiHouse
};

const ServicesSection = () => {
    // Only show the first 4 services on home page to maintain layout
    const displayServices = services.slice(0, 4);

    return (
        <section className="services-section">
            <div className="container">
                <div className="services-grid">
                    {displayServices.map((service, idx) => {
                        const IconComponent = iconMap[service.icon] || PiWrench;
                        return (
                            <div key={idx} className="service-item">
                                <div className="service-icon">
                                    <IconComponent />
                                </div>
                                <div className="service-text">
                                    <h3>{service.title}</h3>
                                    <p>{service.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
