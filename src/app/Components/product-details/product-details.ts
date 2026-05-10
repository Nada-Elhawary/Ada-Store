import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { IProduct } from '../../Models/iproduct';
import { ProductService } from '../../services/product-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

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

  buyProduct() {
    if (this.product) {
      this.cartService.addToCart(this.product);
    }
  }
}
