const ProductService = require('../services/productService');

const ProductController = {
  create: async (req, res) => {
    try {
      const product = await ProductService.create(req.body);
      res.status(201).json(product);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  getAll: async (req, res) => {
    try {
      const products = await ProductService.getAll();
      res.json(products);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getById: async (req, res) => {
    try {
      const product = await ProductService.getById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const product = await ProductService.update(req.params.id, req.body);
      res.json(product);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
};

module.exports = ProductController;
