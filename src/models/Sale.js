class Sale {
  constructor(clientId) {
    this.clientId = clientId;
    this.items = []; // { productId, quantity, price }
  }

  addItem(productId, quantity, price) {
    this.items.push({ productId, quantity, price });
  }

  calculateTotal() {
    return this.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }
}

module.exports = Sale;
