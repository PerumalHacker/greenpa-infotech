import React, { useState } from 'react';

const Booking = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        serviceType: 'Repair & Diagnostic',
        name: '',
        phone: '',
        email: '',
        address: '',
        serialNumber: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Generate Sequential Ticket Number
        const lastSequence = parseInt(localStorage.getItem('ticket_sequence') || '1000', 10);
        const newSequence = lastSequence + 1;
        localStorage.setItem('ticket_sequence', newSequence.toString());

        const ticketNumber = `TKT-${newSequence}`;
        const newBooking = {
            ...formData,
            id: Date.now(),
            ticketNumber,
            timestamp: new Date().toISOString(),
            status: 'Pending'
        };

        console.log("🚀 Sending Booking to Backend:", newBooking);

        // Save to LocalStorage for Admin Demo
        localStorage.setItem('last_ticket', ticketNumber);
        const existingBookings = JSON.parse(localStorage.getItem('admin_bookings') || '[]');
        localStorage.setItem('admin_bookings', JSON.stringify([newBooking, ...existingBookings]));

        // Simulate Network Delay
        setTimeout(() => {
            setSubmitted(true);
        }, 800);
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '600px' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Book a Service</h1>

            {submitted ? (
                <div className="card" style={{ textAlign: 'center', borderColor: 'var(--color-primary)' }}>
                    <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Booking Confirmed!</h2>
                    <div style={{ background: '#F0FDFA', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', textAlign: 'left' }}>
                        <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>✅ Request Received (Ticket: {localStorage.getItem('last_ticket')})</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            Our team has been notified. We will contact you at <strong>{formData.phone}</strong> shortly.
                        </p>
                    </div>
                    <a href="/" className="btn btn-primary">Back to Home</a>
                </div>
            ) : (
                <div className="card">
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Service Type</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            >
                                <option>Repair & Diagnostic</option>
                                <option>Annual Maintenance</option>
                                <option>Data Recovery</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                type="text"
                                required
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone</label>
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                type="tel"
                                required
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email (Optional)</label>
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Address Details</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                rows="2"
                                required
                                placeholder="Enter your full address"
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Serial Number</label>
                            <input
                                name="serialNumber"
                                value={formData.serialNumber}
                                onChange={handleChange}
                                type="text"
                                required
                                placeholder="e.g., SN-123456789"
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Issue Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Confirm Booking</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Booking;
