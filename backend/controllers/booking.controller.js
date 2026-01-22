const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc    Get all bookings for a user
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('service', 'title category')
            .sort({ createdAt: -1 });

        res.status(200).json({
            status: 'success',
            results: bookings.length,
            data: { bookings }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res) => {
    try {
        const { status, page = 1, limit = 20 } = req.query;

        let query = {};
        if (status) {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const bookings = await Booking.find(query)
            .populate('user', 'name email phone')
            .populate('service', 'title category')
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Booking.countDocuments(query);

        res.status(200).json({
            status: 'success',
            results: bookings.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: { bookings }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email phone')
            .populate('service', 'title category price')
            .populate('assignedTo', 'name email phone')
            .populate('notes.addedBy', 'name');

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            });
        }

        // Check if user is authorized to view this booking
        if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to access this booking'
            });
        }

        res.status(200).json({
            status: 'success',
            data: { booking }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
    try {
        const { serviceId, customerInfo, preferredDate, preferredTime, issueDescription, deviceType } = req.body;

        // Verify service exists
        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({
                status: 'error',
                message: 'Service not found'
            });
        }

        const booking = await Booking.create({
            user: req.user._id,
            service: serviceId,
            customerInfo,
            preferredDate,
            preferredTime,
            issueDescription,
            deviceType
        });

        const populatedBooking = await Booking.findById(booking._id)
            .populate('service', 'title category price');

        res.status(201).json({
            status: 'success',
            data: { booking: populatedBooking }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status, estimatedCost, actualCost, assignedTo } = req.body;

        const updateData = { status };

        if (estimatedCost !== undefined) updateData.estimatedCost = estimatedCost;
        if (actualCost !== undefined) updateData.actualCost = actualCost;
        if (assignedTo) updateData.assignedTo = assignedTo;
        if (status === 'completed') updateData.completedAt = new Date();

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).populate('service user assignedTo');

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: { booking }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Add note to booking
// @route   POST /api/bookings/:id/notes
// @access  Private/Admin
exports.addNote = async (req, res) => {
    try {
        const { text } = req.body;

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            });
        }

        booking.notes.push({
            text,
            addedBy: req.user._id
        });

        await booking.save();

        const updatedBooking = await Booking.findById(booking._id)
            .populate('notes.addedBy', 'name');

        res.status(200).json({
            status: 'success',
            data: { booking: updatedBooking }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            });
        }

        // Check if user is authorized
        if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to cancel this booking'
            });
        }

        // Check if booking can be cancelled
        if (booking.status === 'completed' || booking.status === 'cancelled') {
            return res.status(400).json({
                status: 'error',
                message: `Cannot cancel a ${booking.status} booking`
            });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.status(200).json({
            status: 'success',
            data: { booking }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};
