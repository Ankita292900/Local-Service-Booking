const User = require('../models/User');
const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalBookings = await Booking.countDocuments();
        const activeServices = await Service.countDocuments({ isAvailable: true });

        // Calculate revenue
        const completedBookings = await Booking.find({ status: 'completed' });
        const revenue = completedBookings.reduce((acc, b) => acc + b.totalAmount, 0);

        // Get recent bookings
        const recentBookings = await Booking.find()
            .populate('user', 'name')
            .populate('service', 'title')
            .sort('-createdAt')
            .limit(10);

        res.json({
            success: true,
            data: {
                totalUsers,
                totalBookings,
                activeServices,
                revenue,
                recentBookings
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    getStats
};
