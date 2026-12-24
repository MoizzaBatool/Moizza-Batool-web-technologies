const mongoose = require('mongoose');

const CATEGORIES = ['Home', 'Electronics', 'Beauty', 'Toys & Pets', 'Fashion'];

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be below 0'], cast: 'Price must be a number' },
  category: { type: String, required: [true, 'Category is required'], enum: { values: CATEGORIES, message: 'Choose a valid category' } },
  image: String,
  description: String,
  stock: { type: Number, min: [0, 'Stock cannot be below 0'], default: 10, cast: 'Stock must be a number' },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
Product.CATEGORIES = CATEGORIES;
module.exports = Product;
