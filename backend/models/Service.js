const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a service title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a service description']
    },
    category: {
        type: String,
        required: true,
        enum: ['repair', 'sales', 'networking', 'consultation', 'maintenance', 'other']
    },
    price: {
        min: {
            type: Number,
            required: true
        },
        max: {
            type: Number
        }
    },
    duration: {
        type: String,
        default: '1-2 hours'
    },
    features: [{
        type: String
    }],
    icon: {
        type: String,
        default: 'FaTools'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
