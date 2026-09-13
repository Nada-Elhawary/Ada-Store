import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../services/wishlist-service';
import { CartService } from '../../services/cart-service';
import { IProduct } from '../../Models/iproduct';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, TitleCasePipe],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);

  wishlistItems = this.wishlistService.wishlistItems;
  totalItems = this.wishlistService.totalItems;

  removeItem(productId: number) {
    this.wishlistService.removeFromWishlist(productId);
  }

  clearWishlist() {
    this.wishlistService.clearWishlist();
  }

  moveToCart(product: IProduct) {
    this.cartService.addToCart(product);
    this.wishlistService.removeFromWishlist(product.id);
  }

  moveAllToCart() {
    this.wishlistItems().forEach(product => {
      this.cartService.addToCart(product);
    });
    this.wishlistService.clearWishlist();
  }
}
