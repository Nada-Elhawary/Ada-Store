# Platzi Store — Angular E-Commerce Frontend

A single-page e-commerce application built with Angular 20, integrating the public [Platzi Fake Store API](https://fakeapi.platzi.com) for product data and user authentication.

---

## Overview

Platzi Store is a frontend-only Angular application that demonstrates core SPA concepts including reactive forms, route guards, lazy-loaded components, and JWT-based authentication against a third-party REST API.

Users can register, log in, browse the product catalogue, and search for products by title. Unauthenticated users are redirected to the login page, and already-authenticated users are prevented from accessing the login/register pages.

---

## Features

### Authentication
- User registration with name, email, and password
- User login returning a JWT access token
- Token stored in `localStorage` and cleared on logout
- Conditional navbar rendering based on auth state

### Route Protection
- `authGuard` — blocks unauthenticated access to protected pages and redirects to `/login`
- `guestGuard` — prevents logged-in users from revisiting `/login` or `/register` and redirects to `/products`

### Products
- Fetch and display all products from the Platzi Fake Store API
- Product card layout showing image, title, price, and category badge

### Product Search
- Search products by title via a query-param API call
- Results rendered as cards with the same layout as the main product listing
- Input validation with a warning toast when the search field is empty

### UI & Feedback
- Toast notifications (ngx-toastr) for success, error, and warning events
- Responsive grid layout using Bootstrap 5
- Inline form validation messages for all reactive form fields

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 20 (standalone components) |
| Language | TypeScript 5.9 |
| Styling / UI | Bootstrap 5.3, component-scoped CSS |
| Forms | Angular Reactive Forms |
| HTTP | Angular `HttpClient` |
| Routing | Angular Router with lazy loading |
| Notifications | ngx-toastr 19 |
| External API | Platzi Fake Store API (`api.escuelajs.co`) |
| Change Detection | Zoneless (`provideZonelessChangeDetection`) |
| Build Tool | Angular CLI / Vite (`@angular/build`) |
| Test Runner | Karma + Jasmine |
| Backend / Database | None — fully driven by the external API |

---

## Project Structure

```
src/
└── app/
    ├── guards/
    │   ├── auth-guard.ts        # Blocks unauthenticated access
    │   └── guest-guard.ts       # Blocks authenticated users from auth pages
    ├── layout/
    │   └── navbar/              # Global navigation bar component
    ├── pages/
    │   ├── login/               # Login page with reactive form
    │   ├── register/            # Registration page with reactive form
    │   ├── products/            # Product listing page
    │   └── search-products/     # Product search page
    ├── services/
    │   ├── auth.ts              # Auth service (login, register, token management)
    │   └── product.ts           # Product service (getProducts, searchProducts)
    ├── app.routes.ts            # Route definitions
    ├── app.config.ts            # Application providers (router, HTTP, toastr)
    └── app.ts                   # Root component
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or later
- [Angular CLI](https://angular.io/cli) v20

```bash
npm install -g @angular/cli
```

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd E-Commerce

# Install dependencies
npm install
```

### Running the App

```bash
npm start
# or
ng serve
```

Open `http://localhost:4200` in your browser. The app redirects to `/products` by default; unauthenticated users are sent to `/login`.

### Building for Production

```bash
npm run build
# Output is placed in the dist/ directory
```

### Running Tests

```bash
ng test
```

---

## Environment Variables

This project does not use a `.env` file. The API base URL is hardcoded in the service layer:

| Service | Base URL |
|---|---|
| Auth | `https://api.escuelajs.co/api/v1/auth` |
| Products | `https://api.escuelajs.co/api/v1/products` |
| User registration | `https://api.escuelajs.co/api/v1/users` |

If you want to point the app at a different backend, update the URLs in `src/app/services/auth.ts` and `src/app/services/product.ts`.

---

## API Reference

The app consumes the public [Platzi Fake Store API](https://fakeapi.platzi.com).

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/login` | Authenticate a user, returns `access_token` |
| `POST` | `/users/` | Register a new user |
| `GET` | `/products` | Fetch all products |
| `GET` | `/products?title=<query>` | Search products by title |

---

## Notes

- The avatar assigned during registration is a static placeholder (`https://i.pravatar.cc/150?img=3`).
- The JWT token is stored in `localStorage` with no expiry handling on the client side; token validity is determined by the API.
- There is no cart, checkout, or order management functionality in the current implementation.
