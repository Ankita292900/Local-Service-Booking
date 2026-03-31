const Review = require('../models/Review');
const Booking = require('../models/Booking');

// @desc    Add a review
// @route   POST /api/reviews
// @access  Private
const addReview = async (req, res) => {
    try {
        const { service, booking, rating, comment } = req.body;

        const bookingFound = await Booking.findById(booking);
        if (!bookingFound) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Check ownership
        if (bookingFound.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized to review this' });
        }

        // Check if completed
        if (bookingFound.status !== 'completed') {
            return res.status(400).json({ success: false, message: 'Can only review completed bookings' });
        }

        const review = await Review.create({
            user: req.user._id,
            service,
            booking,
            rating,
            comment
        });

        res.status(201).json({ success: true, data: review });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get all reviews for a service
// @route   GET /api/reviews/service/:id
// @access  Public
const getServiceReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ service: req.params.id }).populate('user', 'name');
        res.status(200).json({ success: true, count: reviews.length, data: reviews });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ success: false, message: 'Review not found' });
        }

        await review.deleteOne();
        res.json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    addReview,
    getServiceReviews,
    deleteReview
};
