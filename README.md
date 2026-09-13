# Ada Store

A frontend e-commerce single-page application built with Angular 20, consuming public REST APIs for products and authentication.

---

## Overview

Ada Store is a fully client-side e-commerce SPA built as a portfolio project using Angular 20. It simulates a real online shopping experience — users can browse products, filter by category, search by name, manage a shopping cart and wishlist, and authenticate with a JWT-based login flow.

There is no custom backend. The app integrates two separate public APIs: [Fake Store API](https://fakestoreapi.com) for product data and [Platzi Fake Store API](https://api.escuelajs.co/api/v1) for authentication and user profiles.

---

## Features

### Authentication
- JWT-based login via the Platzi Fake Store API
- User registration with reactive form validation (name, email, Egyptian mobile number pattern, password strength rules, confirm password matching)
- Token stored in `localStorage`; auth state broadcast via `BehaviorSubject`
- Route guards: `authGuard` redirects unauthenticated users to `/login`; `guestGuard` prevents logged-in users from reaching login/register pages
- Profile page fetches and displays user data from the API using a Bearer token
- Expired or invalid token auto-triggers logout and redirects to login

### Product Catalog
- Fetches all products from Fake Store API on load
- Filter by category (electronics, jewellery, men's clothing, women's clothing)
- Real-time search by product title
- Paginated product grid (8 products per page) with prev/next/page-number controls
- Stock badges (In Stock / Low Stock / Only 1 left! / Out of Stock) derived from randomly assigned quantities
- Product detail page with full description, star rating, stock badge, price, and action buttons
- Smooth scroll to product grid on category or page change

### Shopping Cart
- Add to cart from product card or product detail page
- Auth-gated: prompts login if user is not authenticated
- Quantity update and individual item removal
- Order summary with subtotal, free shipping line, and total
- Clear entire cart
- Mock checkout (clears cart, shows confirmation)
- Cart item count shown as a live badge in the navbar
- Cart state is in-memory (resets on page refresh)

### Wishlist
- Add/remove products from wishlist via heart toggle button on product cards and product detail page
- Heart icon fills red when a product is wishlisted; state is consistent across card and detail views
- Wishlist page displays saved items in a responsive card grid
- Move individual items or all items to cart in one click
- Clear entire wishlist
- Wishlist item count shown as a live badge in the navbar
- Wishlist state is in-memory (resets on page refresh)

### UI & Navigation
- Sticky dark navbar with scroll detection
- Responsive mobile menu with overlay and body scroll lock
- User dropdown (desktop) and mobile nav section with profile, orders, wishlist, cart, and logout links
- Toast notifications for all user actions (add to cart, wishlist updates, login, logout, errors)
- Slide-up and fade-in CSS entry animations on page load
- Fully responsive layout using Bootstrap 5 grid (mobile → tablet → desktop)
- 404 Not Found page for unmatched routes

### Other Pages
- **Orders page**: displays mock order history (hardcoded data, not connected to an API)
- **Home page**: hero section with CTA and feature highlights
- **About / Contact pages**: static informational pages

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Angular 20 (standalone components) |
| Language | TypeScript 5.9 |
| Styling | Bootstrap 5.3, custom CSS, Google Fonts (Outfit) |
| UI Icons | Bootstrap Icons (`bi-*` classes) |
| State Management | Angular Signals + `computed()` (no NgRx) |
| HTTP Client | Angular `HttpClient` (`provideHttpClient`) |
| Reactive Forms | Angular `ReactiveFormsModule` |
| Notifications | ngx-toastr 19 |
| Routing | Angular Router (`provideRouter`, `withInMemoryScrolling`) |
| Authentication | JWT via Platzi Fake Store API — token stored in `localStorage` |
| Product API | [Fake Store API](https://fakestoreapi.com) |
| Auth API | [Platzi Fake Store API](https://api.escuelajs.co/api/v1) |
| Build Tool | Angular CLI + Vite (via `@angular/build`) |
| Testing | Karma + Jasmine (scaffolded, not extended) |
| Code Formatting | Prettier |
| Deployment | Not configured |

---

## Project Structure

```
src/
├── app/
│   ├── app.ts                    # Root component
│   ├── app.html                  # Shell: header + router-outlet + footer
│   ├── app.config.ts             # App-level providers (router, HTTP, toastr)
│   ├── app.routes.ts             # All route definitions with guards
│   │
│   ├── Components/               # Reusable, routable-agnostic components
│   │   ├── header/               # Sticky navbar, auth state, cart/wishlist badges, mobile menu
│   │   ├── footer/               # Static footer
│   │   ├── product-card/         # Individual product card with wishlist + cart buttons
│   │   ├── products/             # Shop page shell: category list + search bar
│   │   ├── products-list/        # Product grid with filtering, search, and pagination
│   │   └── product-details/      # Full product detail page
│   │
│   ├── Pages/                    # Route-level page components
│   │   ├── home/                 # Hero landing page
│   │   ├── about/                # Static about page
│   │   ├── contact/              # Static contact page
│   │   ├── login/                # Login form (reactive)
│   │   ├── register/             # Registration form (reactive, FormArray for mobiles)
│   │   ├── cart/                 # Shopping cart page
│   │   ├── wishlist/             # Wishlist page
│   │   ├── profile/              # User profile (loaded from API)
│   │   ├── orders/               # Orders page (mock data)
│   │   └── not-found/            # 404 fallback
│   │
│   ├── services/
│   │   ├── auth.ts               # Auth: login, register, token management, profile
│   │   ├── cart-service.ts       # Cart state via Angular signals
│   │   ├── wishlist-service.ts   # Wishlist state via Angular signals
│   │   ├── product-service.ts    # Product HTTP calls + data mapping
│   │   └── viewport-service.ts   # Scroll utilities (scrollToTop, scrollToElement)
│   │
│   ├── Models/
│   │   ├── iproduct.ts           # IProduct interface
│   │   ├── icategory.ts          # ICategory interface
│   │   └── store.ts              # Store class (local store metadata)
│   │
│   ├── guards/
│   │   ├── auth-guard.ts         # Blocks unauthenticated access → /login
│   │   └── guest-guard.ts        # Blocks authenticated users from login/register → /products
│   │
│   └── shared/
│       └── Directives/
│           └── hover-card.ts     # [appHoverCard] directive: hover border-radius + shadow
│
└── styles.css                    # Global CSS variables, Bootstrap overrides, animations
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [Angular CLI](https://angular.io/cli) v20

```bash
npm install -g @angular/cli@20
```

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd e-commerce

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will be available at `http://localhost:4200`.

### Environment Variables

This project does not use environment files. Both API base URLs are hardcoded in their respective services:

| Service | Hardcoded URL |
|---|---|
| `product-service.ts` | `https://fakestoreapi.com/products` |
| `auth.ts` | `https://api.escuelajs.co/api/v1` |

If you want to move these to environment files, create `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  productApiUrl: 'https://fakestoreapi.com/products',
  authApiUrl: 'https://api.escuelajs.co/api/v1'
};
```

### Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start dev server at `localhost:4200` |
| `npm run build` | Production build to `dist/` |
| `npm run watch` | Development build in watch mode |
| `npm test` | Run unit tests via Karma |

---

## Known Limitations

- **No persistence** — cart and wishlist state is in-memory only and resets on page refresh. No `localStorage` or backend sync.
- **No HTTP interceptor** — the auth token is manually attached only in `Auth.getProfile()`. Other requests do not include the token.
- **Mock orders** — the Orders page displays hardcoded data and is not connected to any API.
- **Fake stock quantity** — product quantity is randomly generated on each fetch (`Math.random() * 20`) since the Fake Store API does not provide stock data.
- **No token expiry handling** — `isLoggedIn()` checks only for the presence of a token in `localStorage`, not its validity or expiry. An expired token will only be detected when `getProfile()` fails.
- **No real checkout** — the checkout button clears the cart and shows an alert. No payment integration exists.

---

## API Reference

### Platzi Fake Store API (Auth)
Base URL: `https://api.escuelajs.co/api/v1`

| Endpoint | Method | Usage |
|---|---|---|
| `/auth/login` | POST | Login — returns `access_token` |
| `/users/` | POST | Register new user |
| `/auth/profile` | GET | Fetch authenticated user profile |

### Fake Store API (Products)
Base URL: `https://fakestoreapi.com/products`

| Endpoint | Method | Usage |
|---|---|---|
| `/products` | GET | Fetch all products |
| `/products/:id` | GET | Fetch single product |
| `/products/category/:name` | GET | Fetch products by category |
| `/products/categories` | GET | Fetch all category names |

---

## License

This project is intended for educational and portfolio purposes.
