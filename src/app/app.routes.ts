import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './core/layouts/blank-layout/blank-layout.component';
import { LoginComponent } from './core/components/login/login.component';
import { RegisterComponent } from './core/components/register/register.component';
import { HomeComponent } from './features/components/home/home.component';
import { BrandsComponent } from './features/components/brands/brands.component';
import { CartComponent } from './features/components/cart/cart.component';
import { CategoriesComponent } from './features/components/categories/categories.component';
import { ProductsComponent } from './features/components/products/products.component';
import { PaymentsComponent } from './features/components/payments/payments.component';
import { WishlistComponent } from './features/components/wishlist/wishlist.component';
import { DetailsComponent } from './features/components/details/details.component';
import { NotfoundComponent } from './features/components/notfound/notfound.component';
import { authGuard } from './core/guards/auth-guard';
import { isLoggedGuard } from './core/guards/is-logged-guard';
import { AllordersComponent } from './features/allorders/allorders.component';
import { ForgotPasswordComponent } from './core/components/forgot-password/forgot-password.component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: '', component: AuthLayoutComponent,
        canActivate:[isLoggedGuard],
        children: [
        { path: 'login', component:LoginComponent, title: 'Login page' },
        { path: 'register', component:RegisterComponent, title: 'Register page' },
        { path: 'forgot', component:ForgotPasswordComponent, title: 'forgotPassword page' },
    ] },
    { path: '', component: BlankLayoutComponent, 
        canActivate:[authGuard],
        children: [ 
        { path: 'home', component:HomeComponent, title: 'Home page' }, 
        { path: 'brands', component:BrandsComponent, title: 'brands page' }, 
        { path: 'cart', component:CartComponent, title: 'Cart page' }, 
        { path: 'categories', component:CategoriesComponent, title: 'categories page' }, 
        { path: 'allorders', component:AllordersComponent, title: 'allorders page' }, 
        { path: 'products', component:ProductsComponent, title: 'products page' },
        {path:'payments/:id',component:PaymentsComponent,title:'payments page'},
        {path:'wishlist',component:WishlistComponent,title:'wishlist page'},
        {path:'details/:slug/:id',component:DetailsComponent,title:'details page'},
        {path:'details/:id',component:DetailsComponent,title:'details page'}
    ]},
    {path: '**', component: NotfoundComponent, title: 'notfound page' },
];
