const db = require('../config/db');

const ProductRepository = {
  create: (name, price, stock) => db.query('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)', [name, price, stock]),
  findAll: () => db.query('SELECT * FROM products'),
  findById: (id) => db.query('SELECT * FROM products WHERE id = ?', [id]),
  update: (id, name, price, stock) => db.query('UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?', [name, price, stock, id]),
};

module.exports = ProductRepository;
