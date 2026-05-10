import { Component, inject, OnInit } from '@angular/core';
import { Store } from '../../Models/store';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { ProductsList } from '../products-list/products-list';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CommonModule, ProductsList],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private productService = inject(ProductService);

  store: Store = new Store(
    "Antigravity Shop",
    ["Qena", "Sohag", "Assuit"],
    "assets/logo.png"
  );

  categoryList: string[] = [];
  searchText: string = "";
  selectedCategoryID: number = 0;
  
  categoryMapping: Record<string, number> = {
    "electronics": 1,
    "jewelery": 2,
    "men's clothing": 3,
    "women's clothing": 4
  };

  ngOnInit(): void {
    this.productService.getCategories().subscribe(cats => {
      this.categoryList = cats;
    });
  }

  getCategoryID(catName: string): number {
    return this.categoryMapping[catName] || 0;
  }
}
