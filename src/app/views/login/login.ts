import { Component, OnInit, OnDestroy } from '@angular/core';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { AppState } from '../../store/app.state';
import * as AuthActions from '../../store/auth/auth.actions';
import * as AuthSelectors from '../../store/auth/auth.selectors';
import { LoginRequest } from '../../models';
import { AuthForm } from '../../components/auth/auth-form';

@Component({
  selector: 'app-login',
  imports: [CommonModule, AuthForm],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  isLoading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  
  loginFormConfig = {
    title: 'Sign In',
    submitButtonText: 'Login',
    fields: [
      { 
        name: 'email', 
        type: 'email', 
        label: 'Email', 
        placeholder: 'Enter your email',
        validators: [Validators.required, Validators.email]
      },
      { 
        name: 'password', 
        type: 'password', 
        label: 'Password', 
        placeholder: 'Enter your password',
        validators: [Validators.required]
      }
    ]
  };

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {}

  ngOnInit(): void {
    
    this.isLoading$ = this.store.select(AuthSelectors.selectAuthLoading);
    this.error$ = this.store.select(AuthSelectors.selectAuthError);

    
    const isAuthenticated$ = this.store.select(AuthSelectors.selectIsAuthenticated);
    if (isAuthenticated$) {
      isAuthenticated$
        .pipe(takeUntil(this.destroy$))
        .subscribe(isAuth => {
          if (isAuth) {
            this.router.navigate(['/dashboard']);
          }
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onFormSubmit(formData: LoginRequest): void {
    this.store.dispatch(AuthActions.login({ credentials: formData }));
  }

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }
}
