const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const { getServices, getService, createService, updateService, deleteService } = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// @route   GET /api/services
router.get('/', getServices);

// @route   GET /api/services/:id
router.get('/:id', getService);

// @route   POST /api/services
router.post('/', protect, admin, upload.single('image'), createService);

// @route   PUT /api/services/:id
router.put('/:id', protect, admin, upload.single('image'), updateService);

// @route   DELETE /api/services/:id
router.delete('/:id', protect, admin, deleteService);

module.exports = router;
