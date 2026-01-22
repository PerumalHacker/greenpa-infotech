import api from '../utils/api';

// Auth API calls
export const authAPI = {
    // Register new user
    register: async (userData) => {
        return await api.post('/auth/register', userData);
    },

    // Login user
    login: async (credentials) => {
        return await api.post('/auth/login', credentials);
    },

    // Get current user
    getMe: async () => {
        return await api.get('/auth/me');
    },

    // Update user profile
    updateProfile: async (userData) => {
        return await api.put('/auth/profile', userData);
    }
};

// Services API calls
export const servicesAPI = {
    // Get all services
    getAll: async (params = {}) => {
        return await api.get('/services', { params });
    },

    // Get service by ID
    getById: async (id) => {
        return await api.get(`/services/${id}`);
    },

    // Create service (admin only)
    create: async (serviceData) => {
        return await api.post('/services', serviceData);
    },

    // Update service (admin only)
    update: async (id, serviceData) => {
        return await api.put(`/services/${id}`, serviceData);
    },

    // Delete service (admin only)
    delete: async (id) => {
        return await api.delete(`/services/${id}`);
    }
};

// Products API calls
export const productsAPI = {
    // Get all products with filtering and pagination
    getAll: async (params = {}) => {
        return await api.get('/products', { params });
    },

    // Get product by ID or slug
    getById: async (identifier) => {
        return await api.get(`/products/${identifier}`);
    },

    // Get all categories
    getCategories: async () => {
        return await api.get('/products/categories/list');
    },

    // Create product (admin only)
    create: async (productData) => {
        return await api.post('/products', productData);
    },

    // Update product (admin only)
    update: async (id, productData) => {
        return await api.put(`/products/${id}`, productData);
    },

    // Delete product (admin only)
    delete: async (id) => {
        return await api.delete(`/products/${id}`);
    }
};

// Bookings API calls
export const bookingsAPI = {
    // Get user's bookings
    getMyBookings: async () => {
        return await api.get('/bookings/my-bookings');
    },

    // Get all bookings (admin only)
    getAll: async (params = {}) => {
        return await api.get('/bookings', { params });
    },

    // Get booking by ID
    getById: async (id) => {
        return await api.get(`/bookings/${id}`);
    },

    // Create new booking
    create: async (bookingData) => {
        return await api.post('/bookings', bookingData);
    },

    // Update booking status (admin only)
    updateStatus: async (id, statusData) => {
        return await api.put(`/bookings/${id}/status`, statusData);
    },

    // Add note to booking (admin only)
    addNote: async (id, noteData) => {
        return await api.post(`/bookings/${id}/notes`, noteData);
    },

    // Cancel booking
    cancel: async (id) => {
        return await api.put(`/bookings/${id}/cancel`);
    }
};

// Admin API calls
export const adminAPI = {
    // Get dashboard statistics
    getStats: async () => {
        return await api.get('/admin/stats');
    },

    // Get all users
    getUsers: async (params = {}) => {
        return await api.get('/admin/users', { params });
    },

    // Update user role
    updateUserRole: async (userId, role) => {
        return await api.put(`/admin/users/${userId}/role`, { role });
    },

    // Toggle user status
    toggleUserStatus: async (userId) => {
        return await api.put(`/admin/users/${userId}/status`);
    },

    // Delete user
    deleteUser: async (userId) => {
        return await api.delete(`/admin/users/${userId}`);
    }
};
