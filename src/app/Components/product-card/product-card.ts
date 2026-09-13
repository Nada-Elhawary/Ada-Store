import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { WishlistService } from '../../services/wishlist-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../Models/iproduct';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product-card',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() prd!: IProduct;
  @Output() showDetailsEvent = new EventEmitter<IProduct>();

  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);

  buyProduct(product: IProduct) {
    this.cartService.addToCart(product);
  }

  toggleWishlist(product: IProduct) {
    this.wishlistService.toggleWishlist(product);
  }

  isInWishlist(productId: number): boolean {
    return this.wishlistService.isInWishlist(productId);
  }

  getStockMessage(): string {
    if (this.prd.quantity === 0) return 'Out of Stock';
    if (this.prd.quantity === 1) return 'Only 1 left!';
    if (this.prd.quantity <= 3) return 'Low Stock';
    return 'In Stock';
  }

  getStockClass(): string {
    if (this.prd.quantity === 0) return 'bg-danger';
    if (this.prd.quantity === 1) return 'bg-warning text-dark';
    if (this.prd.quantity <= 3) return 'bg-info text-dark';
    return 'bg-success';
  }

  showDetails() {
    this.showDetailsEvent.emit(this.prd);
  }
}
