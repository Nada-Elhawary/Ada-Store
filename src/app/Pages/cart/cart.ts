import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private cartService = inject(CartService);

  cartItems = this.cartService.cartItems;
  totalPrice = this.cartService.totalPrice;
  totalItems = this.cartService.totalItems;

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, quantity: string) {
    const q = parseInt(quantity);
    if (!isNaN(q)) {
      this.cartService.updateQuantity(productId, q);
    }
  }

  clearCart() {
    this.cartService.clearCart();
  }

  checkout() {
    alert('Thank you for your purchase! (Mock Checkout)');
    this.cartService.clearCart();
  }
}
