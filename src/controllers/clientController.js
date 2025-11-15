const ClientService = require('../services/clienteService');

const ClientController = {
  create: async (req, res) => {
    try {
      const client = await ClientService.create(req.body);
      res.status(201).json(client);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  getAll: async (req, res) => {
    try {
      const clients = await ClientService.getAll();
      res.json(clients);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getById: async (req, res) => {
    try {
      const client = await ClientService.getById(req.params.id);
      if (!client) return res.status(404).json({ message: 'Client not found' });
      res.json(client);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const client = await ClientService.update(req.params.id, req.body);
      res.json(client);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
};

module.exports = ClientController;
