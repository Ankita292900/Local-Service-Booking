const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    booking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking',
        required: true
    },
    rating: {
        type: Number,
        required: [true, 'Please add a rating between 1 and 5'],
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: [true, 'Please add a comment']
    }
}, {
    timestamps: true
});

// Update service's rating after review
reviewSchema.post('save', async function () {
    const service = await this.model('Service').findById(this.service);
    const reviews = await this.model('Review').find({ service: this.service });
    
    service.reviewCount = reviews.length;
    service.rating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);
    
    await service.save();
});

module.exports = mongoose.model('Review', reviewSchema);
