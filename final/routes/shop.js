const router = require('express').Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { PAGE_SIZE, LOW_STOCK } = require('../config');

const SORTS = { newest: { createdAt: -1, _id: -1 }, price_asc: { price: 1, _id: 1 }, price_desc: { price: -1, _id: 1 } };
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res) => {
  const q = String(req.query.q || '').trim();
  const category = String(req.query.category || '');
  const sort = Object.hasOwn(SORTS, req.query.sort) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  if (category) filter.category = category;

  const [total, count, categories] = await Promise.all([
    Product.countDocuments(), Product.countDocuments(filter), Product.distinct('category'),
  ]);

  // keep the page number between 1 and the last page
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, parseInt(req.query.page, 10) || 1));

  const products = await Product.find(filter).sort(SORTS[sort]).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE);
  const link = (n) => '/?' + new URLSearchParams({ q, category, sort, page: n });

  res.render('index', { title: 'Amazon - Home', products, total, count, categories, q, category, sort, page, pages, link, lowStock: LOW_STOCK });
});

router.get('/products/:id', async (req, res) => {
  const product = mongoose.isObjectIdOrHexString(req.params.id) && await Product.findById(req.params.id);
  if (!product) return res.status(404).render('message', { title: 'Not found', heading: 'Product not found' });
  res.render('product', { title: `${product.name} - Amazon`, product, lowStock: LOW_STOCK });
});

module.exports = router;
