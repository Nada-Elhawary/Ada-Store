import { Injectable, computed, signal, inject } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { ToastrService } from 'ngx-toastr';
import { Auth } from './auth';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private wishlistItemsSignal = signal<IProduct[]>([]);
  private authService = inject(Auth);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  readonly wishlistItems = this.wishlistItemsSignal.asReadonly();

  readonly totalItems = computed(() => this.wishlistItemsSignal().length);

  isInWishlist(productId: number): boolean {
    return this.wishlistItemsSignal().some(p => p.id === productId);
  }

  addToWishlist(product: IProduct) {
    if (!this.authService.isLoggedIn()) {
      this.toastr.info('Please sign in to save items to your wishlist', 'Authentication Required');
      this.router.navigate(['/login']);
      return;
    }

    if (this.isInWishlist(product.id)) {
      this.toastr.info(`${product.title} is already in your wishlist`, 'Wishlist');
      return;
    }

    this.wishlistItemsSignal.update(items => [...items, product]);
    this.toastr.success(`${product.title} added to wishlist`, 'Wishlist');
  }

  removeFromWishlist(productId: number) {
    this.wishlistItemsSignal.update(items => items.filter(p => p.id !== productId));
  }

  toggleWishlist(product: IProduct) {
    if (!this.authService.isLoggedIn()) {
      this.toastr.info('Please sign in to save items to your wishlist', 'Authentication Required');
      this.router.navigate(['/login']);
      return;
    }

    if (this.isInWishlist(product.id)) {
      this.removeFromWishlist(product.id);
      this.toastr.info(`${product.title} removed from wishlist`, 'Wishlist');
    } else {
      this.wishlistItemsSignal.update(items => [...items, product]);
      this.toastr.success(`${product.title} added to wishlist`, 'Wishlist');
    }
  }

  clearWishlist() {
    this.wishlistItemsSignal.set([]);
  }
}
