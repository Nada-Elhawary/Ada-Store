import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnChanges, OnInit } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { IProduct } from '../../Models/iproduct';
import { ProductService } from '../../services/product-service';
import { SimpleChanges } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { ViewportService } from '../../services/viewport-service';

@Component({
  selector: 'app-products-list',
  imports: [CommonModule, ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit, OnChanges {
  @Input() searchText: string = '';
  @Input() selectedCategoryID: number = 0;

  private productService = inject(ProductService);
  private viewportService = inject(ViewportService);
  
  allProducts: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  paginatedProducts: IProduct[] = [];
  isLoading: boolean = true;

  // Pagination state
  currentPage: number = 1;
  pageSize: number = 8;
  totalPages: number = 1;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.allProducts = products;
        this.applyFilter();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products', err);
        this.isLoading = false;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.allProducts.length > 0) {
      this.applyFilter();
      
      // Scroll to top of products when category changes
      if (changes['selectedCategoryID'] && !changes['selectedCategoryID'].firstChange) {
        this.viewportService.scrollToElement('productsGrid', 150);
      }
    }
  }

  private applyFilter(): void {
    const search = this.searchText.toLowerCase().trim();
    const categoryId = Number(this.selectedCategoryID);
    this.filteredProducts = this.allProducts.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search);
      const matchesCategory = categoryId === 0 || p.categoryID === categoryId;
      return matchesSearch && matchesCategory;
    });
    
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
    if (this.totalPages === 0) this.totalPages = 1;
    
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
      this.viewportService.scrollToElement('productsGrid', 150);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
      this.viewportService.scrollToElement('productsGrid', 150);
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
      this.viewportService.scrollToElement('productsGrid', 150);
    }
  }
  
  getPagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
