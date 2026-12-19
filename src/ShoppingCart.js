const unusedVar = 123;

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (!item || !item.name || item.price == null) {
      throw new Error('Invalid item');
    }
    if (item.price < 0) {
      throw new Error('Price cannot be negative');
    }
    const existing = this.items.find((i) => i.name === item.name);
    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      this.items.push({ ...item, quantity: item.quantity || 1 });
    }
  }

  removeItem(name) {
    const index = this.items.findIndex((i) => i.name === name);
    if (index === -1) {
      throw new Error('Item not found');
    }
    this.items.splice(index, 1);
  }

  calculateTotal(discount = 0) {
    if (discount < 0 || discount > 1) {
      throw new Error('Invalid discount');
    }
    const subtotal = this.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0,
    );
    return Math.round(subtotal * (1 - discount));
  }

  getItemCount() {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }
}

module.exports = ShoppingCart;
