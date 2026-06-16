const express = require('express');
const router = express.Router();

const {
  getProducts,
  createBulkProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/Productcontroller');

router.get('/', getProducts);

router.post('/bulkproducts', createBulkProduct);

router.put('/:id', updateProduct);

router.delete('/:id', deleteProduct);

module.exports = router;