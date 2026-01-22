import React, { useState, useEffect } from 'react';
import { servicesAPI } from '../../services/api.service';
import { PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse, PiToolbox, PiLaptop, PiPrinter } from 'react-icons/pi';
import './ServicesSection.css';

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

const ServicesSection = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                const response = await servicesAPI.getAll();
                const allServices = response.data.services || [];
                // Only show the first 4 services on home page to maintain layout
                setServices(allServices.slice(0, 4));
            } catch (err) {
                console.error('Error fetching services:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading || !services.length) {
        return null; // Don't show section while loading or if no services
    }

    return (
        <section className="services-section">
            <div className="container">
                <div className="services-grid">
                    {services.map((service) => {
                        const IconComponent = iconMap[service.icon] || PiWrench;
                        return (
                            <div key={service._id} className="service-item">
                                <div className="service-icon">
                                    <IconComponent />
                                </div>
                                <div className="service-text">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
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
