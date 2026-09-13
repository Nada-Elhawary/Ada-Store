import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { About } from './Pages/about/about';
import { Contact } from './Pages/contact/contact';
import { Products } from './Components/products/products';
import { NotFound } from './Pages/not-found/not-found';
import { Login } from './Pages/login/login';
import { Register } from './Pages/register/register';
import { ProductDetails } from './Components/product-details/product-details';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';
import { Cart } from './Pages/cart/cart';
import { Profile } from './Pages/profile/profile';
import { Orders } from './Pages/orders/orders';
import { Wishlist } from './Pages/wishlist/wishlist';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/products',
        pathMatch: 'full'
    },

    {
        path: 'products',
        component: Products,
        // canActivate: [authGuard]
    },

    {
        path: 'about',
        component: About
    },

    {
        path: 'contact',
        component: Contact
    },

    {
        path: 'login',
        component: Login,
        canActivate: [guestGuard]
    },

    {
        path: 'register',
        component: Register,
        canActivate: [guestGuard]
    },

    {
        path: 'products/:id',
        component: ProductDetails,
        canActivate: [authGuard]
    },

    {
        path: 'cart',
        component: Cart,
        canActivate: [authGuard]
    },

    {
        path: 'profile',
        component: Profile,
        canActivate: [authGuard]
    },

    {
        path: 'orders',
        component: Orders,
        canActivate: [authGuard]
    },

    {
        path: 'wishlist',
        component: Wishlist,
        canActivate: [authGuard]
    },

    {
        path: '**',
        component: NotFound
    }

];
