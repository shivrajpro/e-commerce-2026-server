const express = require('express');
const { getFilteredProducts, getProductById } = require('../../controllers/shop/products-controller');

const router = express.Router();

router.get('/get', getFilteredProducts);
router.get('/get/:id', getProductById)

module.exports = router;