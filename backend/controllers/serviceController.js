const Service = require('../models/Service');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res) => {
    try {
        const { category, q, maxPrice, sort, limit } = req.query;
        let query = {};

        // Filter by category
        if (category) {
            const categories = category.split(',');
            query.category = { $in: categories };
        }

        // Filter by search query
        if (q) {
            query.title = { $regex: q, $options: 'i' };
        }

        // Filter by price
        if (maxPrice) {
            query.price = { $lte: parseInt(maxPrice) };
        }

        let queryBuilder = Service.find(query);

        // Sort
        if (sort === 'price-low') {
            queryBuilder = queryBuilder.sort('price');
        } else if (sort === 'price-high') {
            queryBuilder = queryBuilder.sort('-price');
        } else if (sort === 'rating') {
            queryBuilder = queryBuilder.sort('-rating');
        } else {
            queryBuilder = queryBuilder.sort('-createdAt');
        }

        // Limit
        if (limit) {
            queryBuilder = queryBuilder.limit(parseInt(limit));
        }

        const services = await queryBuilder;

        res.json({
            success: true,
            count: services.length,
            data: services
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
const getService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        res.json({ success: true, data: service });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Create service
// @route   POST /api/services
// @access  Private/Admin
const createService = async (req, res) => {
    try {
        const serviceData = { ...req.body };
        if (req.file) {
            serviceData.image = `/uploads/${req.file.filename}`;
        }
        const service = await Service.create(serviceData);
        res.status(201).json({ success: true, data: service });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private/Admin
const updateService = async (req, res) => {
    try {
        const serviceData = { ...req.body };
        if (req.file) {
            serviceData.image = `/uploads/${req.file.filename}`;
        }
        const service = await Service.findByIdAndUpdate(req.params.id, serviceData, {
            new: true,
            runValidators: true
        });

        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        res.json({ success: true, data: service });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private/Admin
const deleteService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        await service.deleteOne();
        res.json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { getServices, getService, createService, updateService, deleteService };
