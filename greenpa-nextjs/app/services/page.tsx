'use client';

import React from 'react';
import Link from 'next/link';
import { PiWrench, PiCalendarCheck, PiHardDrives, PiGlobe, PiHouse } from 'react-icons/pi';
import servicesData from '../../data/services.json';

export default function ServicesPage() {
  const getServiceIcon = (iconName: string) => {
    const icons: any = {
      wrench: PiWrench,
      calendar: PiCalendarCheck,
      'hard-drive': PiHardDrives,
      globe: PiGlobe,
      house: PiHouse,
    };
    const Icon = icons[iconName] || PiWrench;
    return <Icon size={48} />;
  };

  return (
    <div className="services-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>IT Services</h1>
          <p>Professional IT solutions tailored for your business needs</p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {getServiceIcon(service.icon)}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-footer">
                <span className="service-price">{service.price}</span>
                <Link href="/booking" className="btn-book">Book Now</Link>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="why-choose-us">
          <h2>Why Choose Greenpa Infotech?</h2>
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <h4>Fast Response</h4>
              <p>Same-day service available for emergency repairs</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🏆</span>
              <h4>Expert Technicians</h4>
              <p>Certified professionals with 10+ years experience</p>
            </div>
            <div className="feature">
              <span className="feature-icon">💰</span>
              <h4>Transparent Pricing</h4>
              <p>No hidden costs, get detailed quotes upfront</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🛡️</span>
              <h4>Quality Assurance</h4>
              <p>All services backed by our satisfaction guarantee</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .services-page {
          padding: 2rem 0 4rem;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-header h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .page-header p {
          color: #6b7280;
          font-size: 1.125rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .service-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          border-left: 4px solid #10b981;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .service-icon {
          color: #10b981;
          margin-bottom: 1rem;
        }

        .service-card h3 {
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
          color: #1f2937;
        }

        .service-card p {
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .service-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .service-price {
          color: #10b981;
          font-weight: 700;
          font-size: 1.125rem;
        }

        .btn-book {
          background: #10b981;
          color: white;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s;
        }

        .btn-book:hover {
          background: #059669;
          transform: translateY(-2px);
        }

        .why-choose-us {
          background: #f9fafb;
          padding: 3rem;
          border-radius: 12px;
          margin-top: 4rem;
        }

        .why-choose-us h2 {
          text-align: center;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 2rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature {
          text-align: center;
        }

        .feature-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: 1rem;
        }

        .feature h4 {
          font-size: 1.25rem;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .feature p {
          color: #6b7280;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .why-choose-us {
            padding: 2rem 1rem;
          }
        }
      `}</style>
    </div>
  );
}
