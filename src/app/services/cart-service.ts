import { Injectable, computed, signal, inject } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { ToastrService } from 'ngx-toastr';
import { Auth } from './auth';
import { Router } from '@angular/router';

export interface CartItem {
  product: IProduct;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItemsSignal = signal<CartItem[]>([]);
  private authService = inject(Auth);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  readonly cartItems = this.cartItemsSignal.asReadonly();

  readonly totalItems = computed(() => 
    this.cartItemsSignal().reduce((acc, item) => acc + item.quantity, 0)
  );

  readonly totalPrice = computed(() => 
    this.cartItemsSignal().reduce((acc, item) => acc + (item.product.price * item.quantity), 0)
  );

  addToCart(product: IProduct) {
    if (!this.authService.isLoggedIn()) {
      this.toastr.info('Please sign in to add products to your cart', 'Authentication Required');
      this.router.navigate(['/login']);
      return;
    }

    if (product.quantity <= 0) {
      this.toastr.warning('Product is out of stock');
      return;
    }

    const currentItems = this.cartItemsSignal();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      this.cartItemsSignal.update(items => 
        items.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      );
    } else {
      this.cartItemsSignal.update(items => [...items, { product, quantity: 1 }]);
    }

    this.toastr.success(`${product.title} added to cart`);
  }

  removeFromCart(productId: number) {
    this.cartItemsSignal.update(items => items.filter(item => item.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    this.cartItemsSignal.update(items => 
      items.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  clearCart() {
    this.cartItemsSignal.set([]);
  }
}
