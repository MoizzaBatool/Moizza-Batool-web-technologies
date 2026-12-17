const router = require('express').Router();
const products = require('../controllers/productController');

router.get('/', products.getAll);
router.get('/:id', products.getOne);

module.exports = router;
