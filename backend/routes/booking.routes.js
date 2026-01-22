const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
    getMyBookings,
    getAllBookings,
    getBookingById,
    createBooking,
    updateBookingStatus,
    addNote,
    cancelBooking
} = require('../controllers/booking.controller');

router.get('/my-bookings', protect, getMyBookings);
router.get('/', protect, authorize('admin'), getAllBookings);
router.get('/:id', protect, getBookingById);
router.post('/', protect, createBooking);
router.put('/:id/status', protect, authorize('admin'), updateBookingStatus);
router.post('/:id/notes', protect, authorize('admin'), addNote);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
