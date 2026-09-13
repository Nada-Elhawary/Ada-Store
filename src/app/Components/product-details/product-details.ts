import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { WishlistService } from '../../services/wishlist-service';
import { IProduct } from '../../Models/iproduct';
import { ProductService } from '../../services/product-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productsService = inject(ProductService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private toastr = inject(ToastrService);

  product?: IProduct;
  isLoading: boolean = true;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    if (id) {
      this.isLoading = true;
      this.productsService.getProductById(id).subscribe({
        next: (product) => {
          this.product = product;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error fetching product details', err);
          this.router.navigate(['/products']);
          this.isLoading = false;
        }
      });
    } else {
      this.router.navigate(['/products']);
    }
  }

  get isFavorite(): boolean {
    return this.product ? this.wishlistService.isInWishlist(this.product.id) : false;
  }

  buyProduct() {
    if (this.product) {
      this.cartService.addToCart(this.product);
    }
  }

  toggleFavorite() {
    if (this.product) {
      this.wishlistService.toggleWishlist(this.product);
    }
  }
}
