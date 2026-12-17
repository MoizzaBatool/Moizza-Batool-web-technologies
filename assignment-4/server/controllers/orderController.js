const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');

exports.create = async (req, res, next) => {
  try {
    const { items, customer } = req.body || {};
    if (!Array.isArray(items) || items.length === 0 || !customer) {
      return res.status(400).json({ error: 'Cart and customer details are required' });
    }

    const orderItems = [];
    for (const item of items) {
      const product = mongoose.isValidObjectId(item.id) && await Product.findById(item.id);
      if (!product || !Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({ error: 'Invalid item in cart. Remove it and add it again.' });
      }
      // price comes from the database, never from the browser
      orderItems.push({ product: product._id, quantity: item.quantity, price: product.price });
    }

    const total = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order = await Order.create({ user: req.session.userId, items: orderItems, total, customer });
    res.status(201).json({ data: order });
  } catch (err) {
    next(err);
  }
};
