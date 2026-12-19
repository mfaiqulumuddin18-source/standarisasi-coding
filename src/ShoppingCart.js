const DEFAULT_QUANTITY = 1;
const MIN_DISCOUNT = 0;
const MAX_DISCOUNT = 1;

/**
 * Merepresentasikan keranjang belanja untuk mengelola daftar item dan perhitungan harga.
 */
class ShoppingCart {
  /**
   * Membuat instance ShoppingCart dengan daftar item kosong.
   */
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan item baru ke keranjang atau menambah kuantitas jika item sudah ada.
   * @param {Object} item - Data item yang akan ditambahkan.
   * @param {string} item.name - Nama item.
   * @param {number} item.price - Harga satuan item (tidak boleh negatif).
   * @param {number} [item.quantity=1] - Jumlah item yang ditambahkan.
   * @throws {Error} Jika item tidak valid atau harga bernilai negatif.
   */
  addItem(item) {
    if (
      !item ||
      !item.name ||
      item.price === null ||
      item.price === undefined
    ) {
      throw new Error('Invalid item');
    }

    if (item.price < 0) {
      throw new Error('Price cannot be negative');
    }

    const quantityToAdd = item.quantity || DEFAULT_QUANTITY;
    const existingItem = this.items.find(
      (cartItem) => cartItem.name === item.name,
    );

    if (existingItem) {
      existingItem.quantity += quantityToAdd;
      return;
    }

    this.items.push({ ...item, quantity: quantityToAdd });
  }

  /**
   * Menghapus item dari keranjang berdasarkan nama.
   * @param {string} name - Nama item yang akan dihapus.
   * @throws {Error} Jika item tidak ditemukan di dalam keranjang.
   */
  removeItem(name) {
    const itemIndex = this.items.findIndex(
      (cartItem) => cartItem.name === name,
    );

    if (itemIndex === -1) {
      throw new Error('Item not found');
    }

    this.items.splice(itemIndex, 1);
  }

  /**
   * Menghitung total harga seluruh item di keranjang setelah diskon.
   * @param {number} [discount=0] - Persentase diskon dalam rentang 0 hingga 1.
   * @returns {number} Total harga yang telah dibulatkan.
   * @throws {Error} Jika nilai diskon berada di luar rentang 0 sampai 1.
   */
  calculateTotal(discount = MIN_DISCOUNT) {
    if (discount < MIN_DISCOUNT || discount > MAX_DISCOUNT) {
      throw new Error('Invalid discount');
    }

    const subtotal = this.items.reduce(
      (sum, cartItem) => sum + cartItem.price * cartItem.quantity,
      0,
    );

    return Math.round(subtotal * (1 - discount));
  }

  /**
   * Menghitung total kuantitas seluruh item yang ada di dalam keranjang.
   * @returns {number} Jumlah total item.
   */
  getItemCount() {
    return this.items.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
  }
}

module.exports = ShoppingCart;
