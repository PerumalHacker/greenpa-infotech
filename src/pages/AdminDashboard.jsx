import React, { useState, useEffect } from 'react';
import {
    PiCheckCircle, PiClock, PiXCircle, PiPackage, PiPlus,
    PiTrash, PiPencilSimple, PiImage, PiList
} from 'react-icons/pi';
import { productsAPI, bookingsAPI } from '../services/api.service';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('bookings');
    const [notification, setNotification] = useState(null);
    const [loading, setLoading] = useState(false);

    // --- Notification Helper ---
    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
                borderBottom: '1px solid #E5E7EB',
                paddingBottom: '1rem'
            }}>
                <h1>Admin Dashboard</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className={`btn ${activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('bookings')}
                    >
                        <PiClock style={{ marginRight: '8px' }} /> Bookings
                    </button>
                    <button
                        className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('products')}
                    >
                        <PiPackage style={{ marginRight: '8px' }} /> Products
                    </button>
                </div>
            </div>

            {notification && (
                <div style={{
                    position: 'fixed',
                    top: '80px',
                    right: '20px',
                    background: notification.type === 'error' ? '#EF4444' : 'var(--color-primary)',
                    color: 'white',
                    padding: '1rem 1.5rem',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    animation: 'slideIn 0.3s ease-out'
                }}>
                    {notification.type === 'error' ? <PiXCircle size={20} /> : <PiCheckCircle size={20} />}
                    {notification.message}
                </div>
            )}

            {activeTab === 'bookings' ? (
                <BookingsManager showNotification={showNotification} />
            ) : (
                <ProductsManager showNotification={showNotification} />
            )}
        </div>
    );
};

// --- Bookings Component ---
const BookingsManager = ({ showNotification }) => {
    const [bookings, setBookings] = useState([]);
    const [statusUpdates, setStatusUpdates] = useState({});

    // Load bookings (Mock Logic preserved + API hook capability)
    useEffect(() => {
        // In a real app, use bookingsAPI.getAll()
        // For now, retaining the localStorage/Mock logic from previous version to not break demo
        const data = JSON.parse(localStorage.getItem('admin_bookings') || '[]');

        // Auto-close logic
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
            localStorage.setItem('admin_bookings', JSON.stringify(processedData));
        }
        setBookings(processedData);
    }, []);

    const handleUpdateStatus = (bookingId, currentEmail, currentPhone) => {
        const newStatus = statusUpdates[bookingId];
        if (!newStatus) return;

        const updatedBookings = bookings.map(b => {
            if (b.id === bookingId) {
                return {
                    ...b,
                    status: newStatus,
                    resolvedAt: newStatus === 'Resolved' ? new Date().toISOString() : b.resolvedAt
                };
            }
            return b;
        });

        setBookings(updatedBookings);
        localStorage.setItem('admin_bookings', JSON.stringify(updatedBookings));
        showNotification(`Booking #${bookingId} updated to ${newStatus}`);

        const nextUpdates = { ...statusUpdates };
        delete nextUpdates[bookingId];
        setStatusUpdates(nextUpdates);
    };

    const getAvailableStatuses = (currentStatus) => {
        if (currentStatus === 'Resolved') return ['Resolved', 'Closed'];
        if (currentStatus === 'Closed') return ['Closed'];
        return ['Active', 'Pending', 'In Progress', 'Resolved', 'Closed'];
    };

    return (
        <div className="card">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Recent Service Bookings
            </h2>
            {bookings.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No bookings found.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ background: '#F3F4F6', textAlign: 'left' }}>
                                <th style={{ padding: '0.75rem' }}>Ticket</th>
                                <th style={{ padding: '0.75rem' }}>Service</th>
                                <th style={{ padding: '0.75rem' }}>Customer</th>
                                <th style={{ padding: '0.75rem' }}>Date</th>
                                <th style={{ padding: '0.75rem' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking.id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                                    <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{booking.ticketNumber || '-'}</td>
                                    <td style={{ padding: '0.75rem' }}>{booking.serviceType}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <div>{booking.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{booking.phone}</div>
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>{new Date(booking.timestamp).toLocaleDateString()}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <select
                                                value={statusUpdates[booking.id] || booking.status}
                                                onChange={(e) => setStatusUpdates({ ...statusUpdates, [booking.id]: e.target.value })}
                                                disabled={booking.status === 'Closed'}
                                                style={{
                                                    padding: '0.25rem',
                                                    borderRadius: '4px',
                                                    border: '1px solid #D1D5DB'
                                                }}
                                            >
                                                {getAvailableStatuses(booking.status).map(s => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                            {statusUpdates[booking.id] && statusUpdates[booking.id] !== booking.status && (
                                                <button
                                                    onClick={() => handleUpdateStatus(booking.id, booking.email, booking.phone)}
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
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
    );
};

// --- Products Component ---
const ProductsManager = ({ showNotification }) => {
    const [products, setProducts] = useState([]);
    const [isCreating, setIsCreating] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        brand: '',
        category: 'laptops',
        stock: 0,
        imageUrl: '',
        specKey: '',
        specValue: ''
    });
    const [specs, setSpecs] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await productsAPI.getAll();
            setProducts(res.data.products || []);
        } catch (err) {
            console.error(err);
            showNotification('Failed to fetch products', 'error');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const addSpec = () => {
        if (formData.specKey && formData.specValue) {
            setSpecs([...specs, { key: formData.specKey, value: formData.specValue }]);
            setFormData({ ...formData, specKey: '', specValue: '' });
        }
    };

    const removeSpec = (index) => {
        const newSpecs = [...specs];
        newSpecs.splice(index, 1);
        setSpecs(newSpecs);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Transform specs array to object map
            const specifications = {};
            specs.forEach(s => {
                specifications[s.key] = s.value;
            });

            // Construct payload
            const productData = {
                name: formData.name,
                description: formData.description,
                price: parseFloat(formData.price),
                brand: formData.brand,
                category: formData.category,
                stock: parseInt(formData.stock),
                images: formData.imageUrl ? [{ url: formData.imageUrl, alt: formData.name }] : [],
                specifications: specifications
            };

            await productsAPI.create(productData);
            showNotification('Product created successfully!');
            setIsCreating(false);
            setFormData({
                name: '', description: '', price: '', brand: '', category: 'laptops', stock: 0, imageUrl: '', specKey: '', specValue: ''
            });
            setSpecs([]);
            fetchProducts();
        } catch (err) {
            console.error(err);
            showNotification(err.response?.data?.message || 'Failed to create product', 'error');
        }
    };

    if (isCreating) {
        return (
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2>Add New Product</h2>
                    <button className="btn btn-secondary" onClick={() => setIsCreating(false)}>Cancel</button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Product Name</label>
                            <input
                                type="text" name="name" required
                                value={formData.name} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Brand</label>
                            <input
                                type="text" name="brand"
                                value={formData.brand} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Description</label>
                        <textarea
                            name="description" required rows="3"
                            value={formData.description} onChange={handleInputChange}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Price (₹)</label>
                            <input
                                type="number" name="price" required min="0"
                                value={formData.price} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Stock</label>
                            <input
                                type="number" name="stock" required min="0"
                                value={formData.stock} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Category</label>
                            <select
                                name="category"
                                value={formData.category} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            >
                                <option value="laptops">Laptops</option>
                                <option value="desktops">Desktops</option>
                                <option value="printers">Printers</option>
                                <option value="networking">Networking</option>
                                <option value="accessories">Accessories</option>
                                <option value="components">Components</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Image URL</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <PiImage size={24} style={{ marginTop: '0.5rem', color: '#6B7280' }} />
                            <input
                                type="url" name="imageUrl" placeholder="https://example.com/image.jpg"
                                value={formData.imageUrl} onChange={handleInputChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                        </div>
                    </div>

                    {/* Specifications Section */}
                    <div style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '8px' }}>
                        <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '600' }}>Specifications</label>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                            <input
                                type="text" name="specKey" placeholder="Spec Name (e.g. RAM)"
                                value={formData.specKey} onChange={handleInputChange}
                                style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #D1D5DB' }}
                            />
                            <input
                                type="text" name="specValue" placeholder="Value (e.g. 16GB)"
                                value={formData.specValue} onChange={handleInputChange}
                                style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #D1D5DB' }}
                            />
                            <button
                                type="button" onClick={addSpec}
                                className="btn btn-secondary"
                                style={{ padding: '0.5rem' }}
                            >
                                <PiPlus /> Add
                            </button>
                        </div>

                        {specs.length > 0 && (
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                {specs.map((spec, idx) => (
                                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '0.5rem', borderRadius: '4px', border: '1px solid #E5E7EB' }}>
                                        <span style={{ fontSize: '0.9rem' }}><strong>{spec.key}:</strong> {spec.value}</span>
                                        <button type="button" onClick={() => removeSpec(idx)} style={{ color: '#EF4444' }}>
                                            <PiTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ paddingTop: '1rem', borderTop: '1px solid #E5E7EB' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Create Product
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <PiPackage /> Product Inventory
                </h2>
                <button className="btn btn-primary" onClick={() => setIsCreating(true)}>
                    <PiPlus /> Add Product
                </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                    <tr style={{ background: '#F3F4F6', textAlign: 'left' }}>
                        <th style={{ padding: '0.75rem' }}>Product</th>
                        <th style={{ padding: '0.75rem' }}>Category</th>
                        <th style={{ padding: '0.75rem' }}>Brand</th>
                        <th style={{ padding: '0.75rem' }}>Price</th>
                        <th style={{ padding: '0.75rem' }}>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p._id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                            <td style={{ padding: '0.75rem', fontWeight: '500' }}>{p.name}</td>
                            <td style={{ padding: '0.75rem', textTransform: 'capitalize' }}>{p.category}</td>
                            <td style={{ padding: '0.75rem' }}>{p.brand || '-'}</td>
                            <td style={{ padding: '0.75rem' }}>₹{p.price}</td>
                            <td style={{ padding: '0.75rem' }}>
                                <span style={{
                                    padding: '0.1rem 0.5rem',
                                    borderRadius: '10px',
                                    background: p.stock > 0 ? '#DCFCE7' : '#FEE2E2',
                                    color: p.stock > 0 ? '#166534' : '#991B1B',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold'
                                }}>
                                    {p.stock}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboard;
