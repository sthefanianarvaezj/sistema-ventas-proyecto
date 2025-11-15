const db = require('../config/db');

const ClientRepository = {
  create: (name, email, phone) => db.query(
    'INSERT INTO clients (name, email, phone) VALUES (?, ?, ?)',
    [name, email, phone]
  ),
  findAll: () => db.query('SELECT * FROM clients'),
  findById: (id) => db.query('SELECT * FROM clients WHERE id = ?', [id]),
  update: (id, name, phone) => db.query('UPDATE clients SET name = ?, phone = ? WHERE id = ?', [name, phone, id]),
};

module.exports = ClientRepository;
