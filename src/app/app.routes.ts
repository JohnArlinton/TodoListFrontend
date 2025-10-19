import { Routes } from '@angular/router';
import { Login } from './views/login/login';
import { Register } from './views/register/register';
import { TodoDashboardComponent } from './views/todo-dashboard/todo-dashboard';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: TodoDashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/dashboard' }
];
