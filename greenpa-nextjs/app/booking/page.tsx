'use client';

import React, { useState } from 'react';
import servicesData from '../../data/services.json';
import appConfig from '../../data/config.json';

export default function BookingPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: '' });

        const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL;
        
        if (!scriptUrl) {
            console.warn("Google Sheets URL not configured.");
            setSubmitStatus({ 
                type: 'error', 
                message: 'System configuration missing. Please try booking via phone or email.' 
            });
            setIsSubmitting(false);
            return;
        }

        try {
            // We use FormData because Google Apps Script handles it well without CORS preflight issues
            const data = new FormData();
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('phone', formData.phone);
            data.append('service', formData.service);
            data.append('date', formData.date);
            data.append('message', formData.message);

            await fetch(scriptUrl, {
                method: 'POST',
                body: data,
                mode: 'no-cors' // Bypasses CORS restrictions for Google Apps Script
            });

            // With no-cors, we won't get a readable response back, so we assume success if no network error
            setSubmitStatus({ 
                type: 'success', 
                message: 'Booking submitted successfully! We will contact you shortly.' 
            });
            
            // Reset form
            setFormData({
                name: '',
                email: '',
                phone: '',
                service: '',
                date: '',
                message: ''
            });
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus({ 
                type: 'error', 
                message: 'Failed to submit booking. Please try again or contact us directly.' 
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="booking-page">
            <div className="container">
                <div className="page-header">
                    <h1>Book a Service</h1>
                    <p>Schedule your IT service appointment with us</p>
                </div>

                <div className="booking-form-container">
                    <form onSubmit={handleSubmit} className="booking-form">
                        <div className="form-group">
                            <label htmlFor="name">Full Name *</label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="service">Service Type *</label>
                                <select
                                    id="service"
                                    required
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                >
                                    <option value="">Select a service</option>
                                    {servicesData.map(service => (
                                        <option key={service.id} value={service.title}>{service.title}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="date">Preferred Date *</label>
                                <input
                                    type="date"
                                    id="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Additional Details</label>
                            <textarea
                                id="message"
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Please describe your issue or requirements..."
                            />
                        </div>

                        {submitStatus.message && (
                            <div className={`status-message ${submitStatus.type}`}>
                                {submitStatus.message}
                            </div>
                        )}

                        <button type="submit" className="btn-submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                        </button>
                    </form>

                    <div className="info-sidebar">
                        <h3>Quick Contact</h3>
                        <p><strong>Phone:</strong> {appConfig.contact.phone}</p>
                        <p><strong>Email:</strong> {appConfig.contact.email}</p>
                        <p><strong>Hours:</strong> {appConfig.contact.hours}</p>

                        <h3 style={{ marginTop: '2rem' }}>What to Expect</h3>
                        <ul>
                            <li>✓ Confirmation call within 2 hours</li>
                            <li>✓ Expert technician assignment</li>
                            <li>✓ Transparent pricing quote</li>
                            <li>✓ Quality service guarantee</li>
                        </ul>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .booking-page {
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

        .booking-form-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }

        .booking-form {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: #374151;
          font-weight: 600;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #10b981;
        }

        .btn-submit {
          width: 100%;
          padding: 1rem;
          background: #10b981;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.125rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-submit:hover:not(:disabled) {
          background: #059669;
          transform: translateY(-2px);
        }

        .btn-submit:disabled {
          background: #9ca3af;
          cursor: not-allowed;
          opacity: 0.7;
        }

        .status-message {
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-weight: 500;
          text-align: center;
        }

        .status-message.success {
          background-color: #d1fae5;
          color: #065f46;
          border: 1px solid #10b981;
        }

        .status-message.error {
          background-color: #fee2e2;
          color: #991b1b;
          border: 1px solid #ef4444;
        }

        .info-sidebar {
          background: #f9fafb;
          padding: 2rem;
          border-radius: 12px;
          height: fit-content;
        }

        .info-sidebar h3 {
          color: #1f2937;
          margin-bottom: 1rem;
        }

        .info-sidebar p {
          color: #4b5563;
          margin-bottom: 0.75rem;
          line-height: 1.6;
        }

        .info-sidebar strong {
          color: #10b981;
        }

        .info-sidebar ul {
          list-style: none;
          padding: 0;
          margin: 1rem 0 0 0;
        }

        .info-sidebar li {
          color: #4b5563;
          padding: 0.5rem 0;
        }

        @media (max-width: 768px) {
          .booking-form-container {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
}
