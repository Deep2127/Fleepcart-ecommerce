const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    originalPrice: Number,
    discountPercentage: Number,
    image: String,
    priceHistory: [Number],
    description: String,
    rating: Number,
    ratingCount: Number, // <-- NEW
    reviewCount: Number  // <-- NEW
});

module.exports = mongoose.model('Product', productSchema);