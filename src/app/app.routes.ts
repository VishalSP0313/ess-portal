import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard]
  },
  {
    path: 'leave',
    loadComponent: () => import('./pages/leave/leave').then(m => m.Leave),
    canActivate: [authGuard]
  },
  {
    path: 'payslip',
    loadComponent: () => import('./pages/payslip/payslip').then(m => m.Payslip),
    canActivate: [authGuard]
  },
  {
    path: 'attendance',
    loadComponent: () => import('./pages/attendance/attendance').then(m => m.Attendance),
    canActivate: [authGuard]
  },
  {
    path: 'chatbot',
    loadComponent: () => import('./pages/chatbot/chatbot').then(m => m.Chatbot),
    canActivate: [authGuard]
  },
];