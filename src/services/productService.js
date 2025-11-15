const ProductRepository = require('../repositories/productRepository');
const Product = require('../models/Product');

const ProductService = {
  create: async (data) => {
    const product = new Product(data.name, data.price, data.stock);
    const [result] = await ProductRepository.create(product.name, product.price, product.stock);
    return { id: result.insertId, ...product };
  },
  getAll: async () => {
    const [rows] = await ProductRepository.findAll();
    return rows;
  },
  getById: async (id) => {
    const [rows] = await ProductRepository.findById(id);
    return rows[0] || null;
  },
  update: async (id, data) => {
    const product = await ProductRepository.findById(id);
    if (!product[0]) throw new Error('Product not found');
    await ProductRepository.update(id, data.name, data.price, data.stock);
    return { id, name: data.name, price: data.price, stock: data.stock };
  }
};

module.exports = ProductService;
