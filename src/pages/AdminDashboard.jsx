import React, { useState, useEffect } from 'react';
import { PiCheckCircle, PiClock, PiXCircle } from 'react-icons/pi';

const AdminDashboard = () => {
    // Basic animation styles
    useEffect(() => {
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        return () => document.head.removeChild(style);
    }, []);

    const [bookings, setBookings] = useState([]);
    const [statusUpdates, setStatusUpdates] = useState({});
    const [notification, setNotification] = useState(null);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleUpdateStatus = (bookingId, currentEmail, currentPhone) => {
        const newStatus = statusUpdates[bookingId];
        if (!newStatus) return;

        let updatedBookings = bookings.map(b => {
            if (b.id === bookingId) {
                return {
                    ...b,
                    status: newStatus,
                    // Store resolved date if status becomes Resolved
                    resolvedAt: newStatus === 'Resolved' ? new Date().toISOString() : b.resolvedAt
                };
            }
            return b;
        });

        setBookings(updatedBookings);
        localStorage.setItem('admin_bookings', JSON.stringify(updatedBookings));

        // Simulate Notification Trigger
        console.log(`🔔 STATUS UPDATE: Booking #${bookingId} changed to ${newStatus}`);
        console.log(`📨 Sending Email to ${currentEmail}: Your service status is now ${newStatus}`);
        console.log(`📱 Sending SMS to ${currentPhone}: Status Update: ${newStatus}`);

        showNotification(`Status updated to ${newStatus}. User notified via Email & SMS.`);

        // Clear the pending update
        const nextUpdates = { ...statusUpdates };
        delete nextUpdates[bookingId];
        setStatusUpdates(nextUpdates);
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('admin_bookings') || '[]');

        // Check for Auto-Close Logic (Simulated 2 days)
        const NOW = new Date();
        const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

        let hasUpdates = false;
        const processedData = data.map(booking => {
            if (booking.status === 'Resolved' && booking.resolvedAt) {
                const resolvedDate = new Date(booking.resolvedAt);
                if (NOW - resolvedDate > TWO_DAYS_MS) {
                    hasUpdates = true;
                    return { ...booking, status: 'Closed' };
                }
            }
            return booking;
        });

        if (hasUpdates) {
            console.log("🔄 Auto-closing tickets resolved > 48hrs ago...");
            localStorage.setItem('admin_bookings', JSON.stringify(processedData));
        }

        setBookings(processedData);
    }, []);

    const getAvailableStatuses = (currentStatus) => {
        // Status Locking Logic
        if (currentStatus === 'Resolved') {
            return ['Resolved', 'Closed'];
        }
        if (currentStatus === 'Closed') {
            return ['Closed'];
        }
        return ['Active', 'Pending', 'In Progress', 'Resolved', 'Closed'];
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ marginBottom: '2rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '1rem' }}>
                Admin Dashboard
            </h1>

            {notification && (
                <div style={{
                    position: 'fixed',
                    top: '80px',
                    right: '20px',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '1rem 1.5rem',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000,
                    animation: 'slideIn 0.3s ease-out',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <PiCheckCircle size={20} />
                    {notification}
                </div>
            )}

            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <PiClock /> Recent Service Bookings
                </h2>

                {bookings.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', padding: '2rem', textAlign: 'center', background: '#F9FAFB', borderRadius: 'var(--radius-md)' }}>
                        No bookings found yet. Go to <a href="/services" style={{ color: 'var(--color-primary)' }}>Services</a> to create one.
                    </p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: '#F3F4F6', textAlign: 'left' }}>
                                    <th style={{ padding: '0.75rem', borderRadius: '6px 0 0 6px' }}>Ticket</th>
                                    <th style={{ padding: '0.75rem' }}>Service</th>
                                    <th style={{ padding: '0.75rem' }}>Serial No</th>
                                    <th style={{ padding: '0.75rem' }}>Customer</th>
                                    <th style={{ padding: '0.75rem' }}>Contact</th>
                                    <th style={{ padding: '0.75rem' }}>Address</th>
                                    <th style={{ padding: '0.75rem' }}>Date</th>
                                    <th style={{ padding: '0.75rem', borderRadius: '0 6px 6px 0' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((booking) => (
                                    <tr key={booking.id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                                        <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{booking.ticketNumber || '-'}</td>
                                        <td style={{ padding: '0.75rem', fontWeight: '500' }}>{booking.serviceType}</td>
                                        <td style={{ padding: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{booking.serialNumber || '-'}</td>
                                        <td style={{ padding: '0.75rem' }}>
                                            {booking.name}
                                        </td>
                                        <td style={{ padding: '0.75rem' }}>
                                            <div style={{ fontSize: '0.85rem' }}>{booking.phone}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{booking.email}</div>
                                        </td>
                                        <td style={{ padding: '0.75rem', maxWidth: '200px', fontSize: '0.85rem' }}>
                                            {booking.address || '-'}
                                        </td>
                                        <td style={{ padding: '0.75rem', whiteSpace: 'nowrap', color: 'var(--text-muted)' }}>
                                            {new Date(booking.timestamp).toLocaleDateString()}
                                        </td>
                                        <td style={{ padding: '0.75rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <select
                                                    value={statusUpdates[booking.id] || booking.status}
                                                    onChange={(e) => {
                                                        setStatusUpdates({
                                                            ...statusUpdates,
                                                            [booking.id]: e.target.value
                                                        });
                                                    }}
                                                    disabled={booking.status === 'Closed'}
                                                    style={{
                                                        background: booking.status === 'Closed' ? '#E5E7EB' : '#FEF3C7',
                                                        color: booking.status === 'Closed' ? '#6B7280' : '#D97706',
                                                        padding: '0.25rem 0.5rem',
                                                        borderRadius: 'var(--radius-sm)',
                                                        fontSize: '0.8rem',
                                                        fontWeight: '600',
                                                        border: booking.status === 'Closed' ? '1px solid #D1D5DB' : '1px solid #FCD34D',
                                                        cursor: booking.status === 'Closed' ? 'not-allowed' : 'pointer'
                                                    }}
                                                >
                                                    {getAvailableStatuses(booking.status).map(status => (
                                                        <option key={status} value={status}>{status}</option>
                                                    ))}
                                                </select>
                                                {statusUpdates[booking.id] && statusUpdates[booking.id] !== booking.status && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(booking.id, booking.email, booking.phone)}
                                                        title="Update Status"
                                                        style={{
                                                            background: 'var(--color-primary)',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: 'var(--radius-sm)',
                                                            padding: '0.25rem 0.4rem',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            fontSize: '0.8rem'
                                                        }}
                                                    >
                                                        Update
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
