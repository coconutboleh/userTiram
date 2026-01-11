// Shopping Cart Management
class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
  }

  loadCart() {
    const saved = localStorage.getItem('tiramCart');
    return saved ? JSON.parse(saved) : { package: null, transport: null };
  }

  saveCart() {
    localStorage.setItem('tiramCart', JSON.stringify(this.cart));
    this.updateCartUI();
  }

  addPackage(packageData) {
    this.cart.package = {
      id: packageData.id,
      name: packageData.name,
      type: packageData.type,
      price: packageData.price,
      image: packageData.image,
      duration: packageData.duration
    };
    this.saveCart();
    return true;
  }

  addTransport(transportData) {
    this.cart.transport = {
      id: transportData.id,
      name: transportData.name,
      price: transportData.price,
      image: transportData.image,
      location: transportData.location,
      pickupLocation: transportData.pickupLocation
    };
    this.saveCart();
    return true;
  }

  removePackage() {
    this.cart.package = null;
    this.saveCart();
  }

  removeTransport() {
    this.cart.transport = null;
    this.saveCart();
  }

  hasPackage() {
    return this.cart.package !== null;
  }

  hasTransport() {
    return this.cart.transport !== null;
  }

  getItemCount() {
    let count = 0;
    if (this.cart.package) count++;
    if (this.cart.transport) count++;
    return count;
  }

  getTotalPrice() {
    let total = 0;
    if (this.cart.package) {
      const priceStr = String(this.cart.package.price).replace(/[^\d.]/g, '');
      total += parseFloat(priceStr) || 0;
    }
    if (this.cart.transport) {
      const priceStr = String(this.cart.transport.price).replace(/[^\d.]/g, '');
      total += parseFloat(priceStr) || 0;
    }
    return total;
  }

  clearCart() {
    this.cart = { package: null, transport: null };
    this.saveCart();
  }

  updateCartUI() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getItemCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }
}

// Initialize cart globally
const cart = new ShoppingCart();
window.cart = cart; // Expose to window object

// Update cart UI on page load
document.addEventListener('DOMContentLoaded', () => {
  cart.updateCartUI();
});
