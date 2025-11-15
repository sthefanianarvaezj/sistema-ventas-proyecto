const ClientRepository = require('../repositories/clientRepository');
const Client = require('../models/Client');

const ClientService = {
  create: async (data) => {
    const client = new Client(data.name, data.email, data.phone);
    const [result] = await ClientRepository.create(client.name, client.email, client.phone);
    return { id: result.insertId, ...client, created_at: new Date().toISOString() };
  },
  getAll: async () => {
    const [rows] = await ClientRepository.findAll();
    return rows;
  },
  getById: async (id) => {
    const [rows] = await ClientRepository.findById(id);
    return rows[0] || null;
  },
  update: async (id, data) => {
    const client = await ClientRepository.findById(id);
    if (!client[0]) throw new Error('Client not found');
    await ClientRepository.update(id, data.name, data.phone);
    return { id, name: data.name, email: client[0].email, phone: data.phone };
  }
};

module.exports = ClientService;
