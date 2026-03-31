const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a service title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['plumber', 'electrician', 'carpenter', 'painter', 'cleaner', 'ac technician']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    providerName: {
        type: String,
        required: [true, 'Please add a provider name']
    },
    providerPhone: {
        type: String
    },
    image: {
        type: String,
        default: 'https://via.placeholder.com/400x250'
    },
    rating: {
        type: Number,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
