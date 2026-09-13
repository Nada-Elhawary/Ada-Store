import { Component, ElementRef, HostListener, inject, OnInit, signal, HostBinding, Renderer2 } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../services/auth';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart-service';
import { WishlistService } from '../../services/wishlist-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private router = inject(Router);
  private authService = inject(Auth);
  private toastr = inject(ToastrService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private eRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  cartCount = this.cartService.totalItems;
  wishlistCount = this.wishlistService.totalItems;
  isDropdownOpen = false;
  isMobileMenuOpen = false;
  isScrolled = false;
  userName = signal<string>('Account');

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  ngOnInit() {
    this.authService.authStatus$.subscribe((isLoggedIn) => {
      if (isLoggedIn) {
        this.fetchProfile();
      } else {
        this.userName.set('Account');
      }
    });
  }

  fetchProfile() {
    this.authService.getProfile().subscribe({
      next: (profile: any) => {
        this.userName.set(profile.name);
      },
      error: () => {
        this.userName.set('Account');
      }
    });
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    this.updateBodyScroll();
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    this.updateBodyScroll();
  }

  private updateBodyScroll() {
    if (this.isMobileMenuOpen) {
      this.renderer.addClass(document.body, 'menu-open');
    } else {
      this.renderer.removeClass(document.body, 'menu-open');
    }
  }

  toggleDropdown(event: Event) {
    // event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.closeDropdown();
      this.closeMobileMenu();
    }
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout() {
    this.authService.logout();
    this.toastr.info('Logout successful');
    this.closeDropdown();
    this.router.navigate(['/products']);
  }
}

