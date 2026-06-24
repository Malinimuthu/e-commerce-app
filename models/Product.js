const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: 'https://via.placeholder.com/150' },
    stock: { type: Number, required: true }
});

module.exports = mongoose.model('Product', ProductSchema);