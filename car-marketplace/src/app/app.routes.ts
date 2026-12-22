import { Routes } from '@angular/router';
import { CarsList } from './pages/cars-list/cars-list';
import { CarDetail } from './pages/car-detail/car-detail';
import { CompareCars } from './pages/compare-cars/compare-cars';
import { MyListings } from './pages/my-listings/my-listings';
import { Login } from './pages/login/login';
import { NotFound } from './pages/not-found/not-found';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'cars', component: CarsList },
  { path: 'car/:id', component: CarDetail },
  { path: 'compare', component: CompareCars },
  { path: 'my-listings', component: MyListings, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: '**', component: NotFound },
];