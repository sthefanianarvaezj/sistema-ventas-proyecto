const express = require('express');
const router = express.Router();
const ClientController = require('../controllers/clientController');

router.post('/', ClientController.create);
router.get('/', ClientController.getAll);
router.get('/:id', ClientController.getById);
router.put('/:id', ClientController.update);

module.exports = router;
