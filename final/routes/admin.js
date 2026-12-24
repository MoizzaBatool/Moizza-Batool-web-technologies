const router = require('express').Router();
const mongoose = require('mongoose');
const { requireAdmin } = require('../middleware');
const Product = require('../models/Product');

router.get('/login', (req, res) => {
  res.locals.showLogout = Boolean(req.session.isAdmin);
  res.render('admin/login', { title: 'Admin Login', messages: req.flash('error') });
});

router.post('/login', (req, res) => {
  const password = req.body?.password;
  if (process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect('/admin/products');
  }
  res.status(401).render('admin/login', { title: 'Admin Login', messages: ['Wrong password'] });
});

router.use(requireAdmin); // every route below needs a logged-in admin

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

// only accept the fields in the form
function readForm(body = {}) {
  const data = {};
  for (const f of ['name', 'price', 'category', 'image', 'description', 'stock']) data[f] = body[f] ?? '';
  if (String(data.stock).trim() === '') delete data.stock;
  return data;
}

const notFound = (res) => res.status(404).render('message', { title: 'Not found', heading: 'Product not found' });

function showForm(res, title, action, values, errors = []) {
  res.status(errors.length ? 422 : 200).render('admin/form', { title, action, values, errors, categories: Product.CATEGORIES });
}

// shows validation errors on the form, anything else goes to the 500 handler
function handleError(err, res, title, action, values) {
  if (err.name !== 'ValidationError') throw err;
  showForm(res, title, action, values, Object.values(err.errors).map((e) => e.message));
}

router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/list', { title: 'Admin Products', products, messages: req.flash('success') });
});

router.get('/products/new', (req, res) => showForm(res, 'New Product', '/admin/products', { stock: 10 }));

router.post('/products', async (req, res) => {
  const data = readForm(req.body);
  try {
    await Product.create(data);
  } catch (err) {
    return handleError(err, res, 'New Product', '/admin/products', data);
  }
  req.flash('success', 'Product created');
  res.redirect('/admin/products');
});

router.param('id', (req, res, next, id) => (mongoose.isObjectIdOrHexString(id) ? next() : notFound(res)));

router.get('/products/:id/edit', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  showForm(res, 'Edit Product', `/admin/products/${product.id}`, product);
});

router.post('/products/:id', async (req, res) => {
  const data = readForm(req.body);
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, data, { runValidators: true });
    if (!product) return notFound(res);
  } catch (err) {
    return handleError(err, res, 'Edit Product', `/admin/products/${req.params.id}`, data);
  }
  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
});

router.post('/products/:id/delete', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
