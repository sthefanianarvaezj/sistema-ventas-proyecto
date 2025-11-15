const SaleService = require('../services/saleService');

const SaleController = {
  create: async (req, res) => {
    try {
      const sale = await SaleService.create(req.body.client_id, req.body.products);
      res.status(201).json(sale);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
  getAll: async (req, res) => {
    const sales = await SaleService.getAll();
    res.json(sales);
  },
  getById: async (req, res) => {
    const sale = await SaleService.getById(req.params.id);
    if (!sale) return res.status(404).json({ message: 'Sale not found' });
    res.json(sale);
  }
};

module.exports = SaleController;
