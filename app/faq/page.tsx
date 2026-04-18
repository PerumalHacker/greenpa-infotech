'use client';

import React, { useState } from 'react';

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "What is your service area?",
            answer: "We primarily serve Chennai and surrounding areas. For locations outside Chennai, please contact us for availability."
        },
        {
            question: "Do you provide warranty on products?",
            answer: "Yes, all our products come with manufacturer warranty. Additionally, we offer extended warranty options for most products."
        },
        {
            question: "How quickly can you respond to service requests?",
            answer: "We aim to respond within 2 hours for emergency requests. Regular service bookings are typically scheduled within 24 hours."
        },
        {
            question: "Do you offer annual maintenance contracts?",
            answer: "Yes, we offer comprehensive Annual Maintenance Contracts (AMC) for both individual devices and complete IT infrastructure."
        },
        {
            question: "What are your payment options?",
            answer: "We accept cash, UPI, credit/debit cards, and bank transfers. For AMC contracts, we also offer installment options."
        },
        {
            question: "Do you provide on-site service?",
            answer: "Yes, we provide on-site service for most issues. However, some complex repairs may require the device to be brought to our service center."
        },
        {
            question: "Can I track my service request?",
            answer: "Yes, once you book a service, you'll receive updates via SMS and email. You can also call us anytime for status updates."
        },
        {
            question: "Do you sell refurbished products?",
            answer: "We primarily deal in new products. However, we occasionally have certified refurbished items available at discounted prices."
        }
    ];

    return (
        <div className="faq-page">
            <div className="container">
                <div className="page-header">
                    <h1>Frequently Asked Questions</h1>
                    <p>Find answers to common questions about our products and services</p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div key={index} className="faq-item">
                            <button
                                className={`faq-question ${openIndex === index ? 'active' : ''}`}
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span>{faq.question}</span>
                                <span className="toggle-icon">{openIndex === index ? '−' : '+'}</span>
                            </button>
                            {openIndex === index && (
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="contact-cta">
                    <h2>Still have questions?</h2>
                    <p>Feel free to reach out to us</p>
                    <a href="tel:+919876543210" className="btn-contact">Contact Us</a>
                </div>
            </div>

            <style jsx>{`
        .faq-page {
          padding: 2rem 0 4rem;
        }

        .container {
          max-width: 900px;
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

        .faq-list {
          margin-bottom: 3rem;
        }

        .faq-item {
          background: white;
          border-radius: 8px;
          margin-bottom: 1rem;
          border: 1px solid #e5e7eb;
          overflow: hidden;
        }

        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          background: none;
          border: none;
          text-align: left;
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          cursor: pointer;
          transition: all 0.2s;
        }

        .faq-question:hover {
          background: #f9fafb;
        }

        .faq-question.active {
          color: #10b981;
          background: #f9fafb;
        }

        .toggle-icon {
          font-size: 1.5rem;
          color: #10b981;
        }

        .faq-answer {
          padding: 0 1.25rem 1.25rem;
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .faq-answer p {
          color: #4b5563;
          line-height: 1.7;
        }

        .contact-cta {
          text-align: center;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 3rem 2rem;
          border-radius: 12px;
        }

        .contact-cta h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .contact-cta p {
          margin-bottom: 1.5rem;
          opacity: 0.9;
        }

        .btn-contact {
          display: inline-block;
          background: white;
          color: #10b981;
          padding: 0.875rem 1.75rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s;
        }

        .btn-contact:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
      `}</style>
        </div>
    );
}
