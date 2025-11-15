const db = require('../config/db');
const SaleRepository = require('../repositories/saleRepository');
const Sale = require('../models/Sale');

const SaleService = {
  create: async (clientId, products) => {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      const sale = new Sale(clientId);

      for (const p of products) {
        const [productRows] = await SaleRepository.getProductById(p.product_id);
        if (!productRows.length) throw new Error(`Product ${p.product_id} not found`);
        if (productRows[0].stock < p.quantity) throw new Error(`Insufficient stock for product ${p.product_id}`);
        sale.addItem(p.product_id, p.quantity, productRows[0].price);
      }

      const total = sale.calculateTotal();
      const [saleResult] = await SaleRepository.createSale(clientId);
      const saleId = saleResult.insertId;

      for (const item of sale.items) {
        await SaleRepository.createSaleDetail(saleId, item.productId, item.quantity, item.quantity * item.price);
        const [productRows] = await SaleRepository.getProductById(item.productId);
        const newStock = productRows[0].stock - item.quantity;
        await SaleRepository.updateProductStock(item.productId, newStock);
      }

      await SaleRepository.updateSaleTotal(saleId, total);
      await conn.commit();

      return { id: saleId, client_id: clientId, total, details: sale.items.map(i => ({ product_id: i.productId, quantity: i.quantity, subtotal: i.quantity * i.price })), created_at: new Date().toISOString() };

    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  getAll: async () => {
    const [rows] = await SaleRepository.getAllSales();
    return rows;
  },

  getById: async (id) => {
    const [sales] = await SaleRepository.getSaleById(id);
    if (!sales.length) return null;
    const [details] = await SaleRepository.getSaleDetailsBySaleId(id);
    return { id, client: sales[0].client, total: sales[0].total, products: details };
  }
};

module.exports = SaleService;
