import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home').then(m => m.Home), pathMatch: 'full' },
  { path: 'work', loadComponent: () => import('./components/work/work').then(m => m.Work), pathMatch: 'full' },
  { path: 'skills', loadComponent: () => import('./components/skills/skills').then(m => m.Skills), pathMatch: 'full' },
  { path: 'contact', loadComponent: () => import('./components/contact/contact').then(m => m.Contact), pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
