const products = require('../models/productmodel');

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    const allProducts = await products.find();

    res.status(200).json(allProducts);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

// Create Bulk Products
exports.createBulkProduct = async (req, res) => {
  try {
    await products.create(req.body);

    res.status(201).json({
      msg: 'Products saved successfully'
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    await products.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      msg: 'Product updated successfully'
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    await products.findByIdAndDelete(req.params.id);

    res.status(200).json({
      msg: 'Product deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};