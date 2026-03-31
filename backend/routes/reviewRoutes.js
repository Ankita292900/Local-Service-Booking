const express = require('express');
const router = express.Router();
const {
    addReview,
    getServiceReviews,
    deleteReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// @route   POST /api/reviews
router.post('/', protect, addReview);

// @route   GET /api/reviews/service/:id
router.get('/service/:id', getServiceReviews);

// @route   DELETE /api/reviews/:id
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
