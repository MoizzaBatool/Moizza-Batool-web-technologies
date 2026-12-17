const mongoose = require('mongoose');
const Product = require('../models/Product');

exports.getAll = async (req, res, next) => {
  try {
    res.status(200).json({ data: await Product.find() });
  } catch (err) {
    next(err); // goes to the error handler
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = mongoose.isValidObjectId(id) && await Product.findById(id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
};
