import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  color: string;
  icon: string;
  tag?: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  imports: [CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly categories = ['All items', 'Coffee', 'Tea', 'Bakery', 'Cold drinks'];
  protected readonly products: Product[] = [
    { id: 1, name: 'Cappuccino', category: 'Coffee', price: 4.5, color: 'sand', icon: '☕', tag: 'Popular' },
    { id: 2, name: 'Iced Matcha', category: 'Cold drinks', price: 5.25, color: 'sage', icon: '🍵', tag: 'New' },
    { id: 3, name: 'Butter Croissant', category: 'Bakery', price: 3.75, color: 'peach', icon: '🥐' },
    { id: 4, name: 'Flat White', category: 'Coffee', price: 4.25, color: 'lavender', icon: '☕' },
    { id: 5, name: 'Blueberry Muffin', category: 'Bakery', price: 3.5, color: 'blue', icon: '🧁' },
    { id: 6, name: 'Strawberry Fizz', category: 'Cold drinks', price: 4.75, color: 'pink', icon: '🍓' },
    { id: 7, name: 'Chai Latte', category: 'Tea', price: 4.5, color: 'peach', icon: '🫖' },
    { id: 8, name: 'Almond Danish', category: 'Bakery', price: 4.0, color: 'sand', icon: '🥮' },
    { id: 9, name: 'Cold Brew', category: 'Coffee', price: 4.75, color: 'blue', icon: '🧋' },
    { id: 10, name: 'Jasmine Green Tea', category: 'Tea', price: 3.75, color: 'sage', icon: '🍵' },
    { id: 11, name: 'Iced Vanilla Latte', category: 'Cold drinks', price: 5.0, color: 'lavender', icon: '🥤' },
    { id: 12, name: 'Chocolate Cookie', category: 'Bakery', price: 2.75, color: 'pink', icon: '🍪' },
  ];

  protected readonly selectedCategory = signal('All items');
  protected readonly searchQuery = signal('');
  protected readonly cart = signal<CartItem[]>([]);
  protected readonly paymentMethod = signal<'Card' | 'Cash'>('Card');
  protected readonly checkoutComplete = signal(false);
  protected readonly orderNumber = signal('');
  protected readonly paidTotal = signal(0);

  protected readonly filteredProducts = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();
    return this.products.filter((product) => {
      const matchesCategory = category === 'All items' || product.category === category;
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  protected readonly itemCount = computed(() =>
    this.cart().reduce((total, item) => total + item.quantity, 0),
  );
  protected readonly subtotal = computed(() =>
    this.cart().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );
  protected readonly tax = computed(() => this.subtotal() * 0.08);
  protected readonly total = computed(() => this.subtotal() + this.tax());

  protected addToCart(product: Product): void {
    this.cart.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);
      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  protected changeQuantity(productId: number, change: number): void {
    this.cart.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  protected completeCheckout(): void {
    if (this.cart().length === 0) return;
    this.paidTotal.set(this.total());
    this.orderNumber.set(`#${Math.floor(1000 + Math.random() * 9000)}`);
    this.checkoutComplete.set(true);
    this.cart.set([]);
  }
}
