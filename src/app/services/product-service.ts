import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProduct } from '../Models/iproduct';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';

  getAllProducts(): Observable<IProduct[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(products => products.map(p => this.mapProduct(p)))
    );
  }

  getProductById(id: number): Observable<IProduct> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(p => this.mapProduct(p))
    );
  }

  getProductsByCategory(category: string): Observable<IProduct[]> {
    return this.http.get<any[]>(`${this.apiUrl}/category/${category}`).pipe(
      map(products => products.map(p => this.mapProduct(p)))
    );
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/categories`);
  }

  private mapProduct(p: any): IProduct {
    return {
      ...p,
      name: p.title, // Backward compatibility
      img: p.image,   // Backward compatibility
      quantity: Math.floor(Math.random() * 20), // Fake quantity as API doesn't provide it
      categoryID: this.mapCategoryToId(p.category) // Fake ID mapping
    };
  }

  private mapCategoryToId(category: string): number {
    const categories: Record<string, number> = {
      "electronics": 1,
      "jewelery": 2,
      "men's clothing": 3,
      "women's clothing": 4
    };
    return categories[category] || 0;
  }

  buy(productId: number) {
    // Since we are now using dynamic data, buy logic would normally involve an API call.
    // For now, we just log it or manage a local cart service.
    console.log(`Product ${productId} added to cart`);
  }
}
