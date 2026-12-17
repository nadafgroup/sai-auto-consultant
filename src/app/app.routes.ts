import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent),
    title: 'साई ऑटो कन्सल्टंट | RTO Agent Sangli'
  },
  { path: '**', redirectTo: '' }
];