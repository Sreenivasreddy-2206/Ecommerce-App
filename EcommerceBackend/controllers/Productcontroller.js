const Product = require('../models/productmodel');

exports.getProducts = async (req, res) => {
  try {
    const allProducts = await Product.find();

    res.status(200).json(allProducts);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.createBulkProduct = async (req, res) => {
  try {
    await Product.create(req.body);

    res.status(201).json({
      msg: 'Products saved successfully'
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {

    const updatedProduct =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    if (!updatedProduct) {
      return res.status(404).json({
        msg: 'Product not found'
      });
    }

    res.status(200).json({
      msg: 'Product updated successfully',
      product: updatedProduct
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {

    const deletedProduct =
      await Product.findByIdAndDelete(
        req.params.id
      );

    if (!deletedProduct) {
      return res.status(404).json({
        msg: 'Product not found'
      });
    }

    res.status(200).json({
      msg: 'Product deleted successfully'
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};