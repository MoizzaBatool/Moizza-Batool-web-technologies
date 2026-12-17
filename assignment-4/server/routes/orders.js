const router = require('express').Router();
const requireLogin = require('../middleware/requireLogin');
const orders = require('../controllers/orderController');

router.post('/', requireLogin, orders.create);

module.exports = router;
