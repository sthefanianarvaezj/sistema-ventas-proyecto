const express = require('express');
const router = express.Router();
const SaleController = require('../controllers/saleController');

// Crear nueva venta
router.post('/', SaleController.create);

// Listar todas las ventas
router.get('/', SaleController.getAll);

// Obtener venta por id
router.get('/:id', SaleController.getById);

module.exports = router;
