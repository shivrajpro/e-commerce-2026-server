const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
    image: String,
    title: String,
    category: String,
    description: String,
    brand: String,
    price: Number,
    salePrice: Number,
    totalStock: Number
}, { timestamps: true })

module.exports = mongoose.model('Product', ProductSchema);