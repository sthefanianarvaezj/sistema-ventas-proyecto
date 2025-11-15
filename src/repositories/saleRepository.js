const db = require('../config/db');

const SaleRepository = {
  createSale: (clientId) => db.query('INSERT INTO sales (client_id) VALUES (?)', [clientId]),
  createSaleDetail: (saleId, productId, quantity, subtotal) =>
    db.query('INSERT INTO sale_details (sale_id, product_id, quantity, subtotal) VALUES (?, ?, ?, ?)',
             [saleId, productId, quantity, subtotal]),
  getProductById: (id) => db.query('SELECT * FROM products WHERE id = ?', [id]),
  getAllSales: () => db.query(
    `SELECT s.id, c.name AS client, s.total, DATE(s.created_at) AS date
     FROM sales s JOIN clients c ON s.client_id = c.id ORDER BY s.created_at DESC`
  ),
  getSaleById: (id) => db.query(
    `SELECT s.id, c.name AS client, s.total FROM sales s
     JOIN clients c ON s.client_id = c.id WHERE s.id = ?`, [id]
  ),
  getSaleDetailsBySaleId: (saleId) => db.query(
    `SELECT p.name, sd.quantity FROM sale_details sd
     JOIN products p ON sd.product_id = p.id WHERE sd.sale_id = ?`, [saleId]
  ),
  updateSaleTotal: (saleId, total) => db.query('UPDATE sales SET total = ? WHERE id = ?', [total, saleId]),
  updateProductStock: (productId, newStock) => db.query('UPDATE products SET stock = ? WHERE id = ?', [newStock, productId])
};

module.exports = SaleRepository;
