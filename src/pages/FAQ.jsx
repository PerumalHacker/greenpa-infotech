import React, { useState } from 'react';
import { PiCaretDown, PiCaretUp } from 'react-icons/pi';
import './FAQ.css';

const faqData = [
    {
        category: 'General',
        questions: [
            {
                q: 'What services does Greenpa Infotech offer?',
                a: 'We provide comprehensive IT solutions including computer repairs, laptop servicing, printer maintenance, network setup, data recovery, and IT consultation for both home and office environments.'
            },
            {
                q: 'Do you provide on-site services?',
                a: 'Yes! We offer both on-site and in-store services. For on-site visits, our expert technicians can come to your location within 24 hours of booking.'
            },
            {
                q: 'What areas do you serve?',
                a: 'We primarily serve Chennai and surrounding areas. Contact us to check if we service your location.'
            }
        ]
    },
    {
        category: 'Repairs & Services',
        questions: [
            {
                q: 'How long does a typical repair take?',
                a: 'Most repairs are completed within 24-48 hours. Complex issues may take 3-5 business days. We provide estimated timelines during diagnosis.'
            },
            {
                q: 'Do you offer warranty on repairs?',
                a: 'Yes, all our repairs come with a 30-90 day warranty depending on the type of service. Parts replaced come with manufacturer warranty.'
            },
            {
                q: 'What brands do you service?',
                a: 'We service all major brands including Dell, HP, Lenovo, Acer, Asus, Apple, and more for computers and laptops.'
            }
        ]
    },
    {
        category: 'Pricing & Payment',
        questions: [
            {
                q: 'How much do your services cost?',
                a: 'Pricing varies based on the service. Diagnostic charges start from ₹499. We provide detailed quotations before proceeding with any work.'
            },
            {
                q: 'What payment methods do you accept?',
                a: 'We accept cash, UPI, credit/debit cards, and online bank transfers. Payment is collected after service completion.'
            },
            {
                q: 'Do you charge for diagnosis?',
                a: 'Yes, we charge a minimal diagnostic fee of ₹499 which is waived if you proceed with the repair.'
            }
        ]
    },
    {
        category: 'Products & Shop',
        questions: [
            {
                q: 'Do you sell new computers and laptops?',
                a: 'Yes, we sell a wide range of new computers, laptops, printers, and IT accessories from leading brands at competitive prices.'
            },
            {
                q: 'Can I order products online?',
                a: 'Yes, you can browse our product catalog and place orders online. We offer home delivery within Chennai.'
            },
            {
                q: 'Do you provide installation services for purchased products?',
                a: 'Absolutely! We provide free basic installation for products purchased from us. Advanced setup may have additional charges.'
            }
        ]
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleQuestion = (categoryIndex, questionIndex) => {
        const index = `${categoryIndex}-${questionIndex}`;
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq-page container" style={{ padding: '4rem 1rem' }}>
            <div className="faq-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
                    Frequently Asked Questions
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Find answers to common questions about our services, products, and policies.
                </p>
            </div>

            <div className="faq-content" style={{ maxWidth: '900px', margin: '0 auto' }}>
                {faqData.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="faq-category" style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                            {category.category}
                        </h2>
                        <div className="faq-questions">
                            {category.questions.map((item, questionIndex) => {
                                const index = `${categoryIndex}-${questionIndex}`;
                                const isOpen = openIndex === index;

                                return (
                                    <div key={questionIndex} className="faq-item">
                                        <button
                                            className="faq-question"
                                            onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                                        >
                                            <span>{item.q}</span>
                                            {isOpen ? <PiCaretUp /> : <PiCaretDown />}
                                        </button>
                                        {isOpen && (
                                            <div className="faq-answer">
                                                {item.a}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="faq-contact" style={{
                textAlign: 'center',
                marginTop: '4rem',
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
                borderRadius: '12px'
            }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Still have questions?</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Can't find the answer you're looking for? Please contact our customer support team.
                </p>
                <a href="/booking" className="btn btn-primary">Contact Us</a>
            </div>
        </div>
    );
};

export default FAQ;
