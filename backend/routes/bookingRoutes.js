const express = require('express');
const router = express.Router();
const {
    createBooking,
    getMyBookings,
    getAllBookings,
    updateBookingStatus,
    cancelBooking
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// @route   POST /api/bookings
router.post('/', protect, createBooking);

// @route   GET /api/bookings/my
router.get('/my', protect, getMyBookings);

// @route   GET /api/bookings
router.get('/', protect, admin, getAllBookings);

// @route   PUT /api/bookings/:id/status
router.put('/:id/status', protect, admin, updateBookingStatus);

// @route   DELETE /api/bookings/:id
router.delete('/:id', protect, cancelBooking);

module.exports = router;
