import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  // Mock data for orders
  orders = [
    {
      id: 'ORD-93821',
      date: new Date('2023-11-15T10:30:00'),
      status: 'Delivered',
      total: 129.99,
      items: [
        { name: 'Fjallraven - Foldsack No. 1 Backpack', quantity: 1, price: 109.95 },
        { name: 'Mens Casual Premium Slim Fit T-Shirts', quantity: 1, price: 20.04 }
      ]
    },
    {
      id: 'ORD-84729',
      date: new Date('2023-10-22T14:45:00'),
      status: 'Processing',
      total: 695.00,
      items: [
        { name: 'Solid Gold Petite Micropave', quantity: 1, price: 168.00 },
        { name: 'WD 2TB Elements Portable External Hard Drive', quantity: 1, price: 64.00 }
      ]
    }
  ];

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-success';
      case 'processing': return 'bg-warning text-dark';
      case 'shipped': return 'bg-info';
      case 'cancelled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
