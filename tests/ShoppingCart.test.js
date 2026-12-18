const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  test('should add item when item is valid', () => {
    // Arrange
    const item = { name: 'Book', price: 100000 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.items).toHaveLength(1);
  });

  test('should increase quantity when same item is added twice', () => {
    // Arrange
    const item = { name: 'Book', price: 100000 };

    // Act
    cart.addItem(item);
    cart.addItem(item);

    // Assert
    expect(cart.items[0].quantity).toBe(2);
  });

  test('should throw error when item is null', () => {
    // Arrange & Act & Assert
    expect(() => cart.addItem(null)).toThrow('Invalid item');
  });

  test('should throw error when item has no name', () => {
    // Arrange
    const invalidItem = { price: 1000 };

    // Act & Assert
    expect(() => cart.addItem(invalidItem)).toThrow('Invalid item');
  });

  test('should throw error when price is negative', () => {
    // Arrange
    const invalidItem = { name: 'Pen', price: -5 };

    // Act & Assert
    expect(() => cart.addItem(invalidItem)).toThrow('Price cannot be negative');
  });

  test('should remove item when item exists', () => {
    // Arrange
    cart.addItem({ name: 'Book', price: 100000 });

    // Act
    cart.removeItem('Book');

    // Assert
    expect(cart.items).toHaveLength(0);
  });

  test('should throw error when removing item that does not exist', () => {
    // Arrange & Act & Assert
    expect(() => cart.removeItem('Ghost')).toThrow('Item not found');
  });

  test('should return 0 when cart is empty', () => {
    // Arrange & Act
    const total = cart.calculateTotal();

    // Assert
    expect(total).toBe(0);
  });

  test('should calculate total when cart has multiple items', () => {
    // Arrange
    cart.addItem({ name: 'Book', price: 100000, quantity: 2 });
    cart.addItem({ name: 'Pen', price: 5000 });

    // Act
    const total = cart.calculateTotal();

    // Assert
    expect(total).toBe(205000);
  });

  test('should apply discount when discount is valid', () => {
    // Arrange
    cart.addItem({ name: 'Book', price: 100000 });

    // Act
    const total = cart.calculateTotal(0.1);

    // Assert
    expect(total).toBe(90000);
  });

  test('should throw error when discount is out of range', () => {
    // Arrange & Act & Assert
    expect(() => cart.calculateTotal(1.5)).toThrow('Invalid discount');
    expect(() => cart.calculateTotal(-0.1)).toThrow('Invalid discount');
  });

  test('should count items by quantity when cart has several items', () => {
    // Arrange
    cart.addItem({ name: 'Book', price: 100000, quantity: 2 });
    cart.addItem({ name: 'Pen', price: 5000 });

    // Act
    const count = cart.getItemCount();

    // Assert
    expect(count).toBe(3);
  });
});
