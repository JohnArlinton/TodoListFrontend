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
import { RegisterRequest } from '../../models';
import { AuthForm } from '../../components/auth/auth-form';

@Component({
  selector: 'app-register',
  imports: [CommonModule, AuthForm],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  isLoading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  
  registerFormConfig = {
    title: 'Create Account',
    submitButtonText: 'Register',
    fields: [
      { 
        name: 'firstName', 
        type: 'text', 
        label: 'First Name', 
        placeholder: 'Enter your first name',
        validators: [Validators.required]
      },
      { 
        name: 'lastName', 
        type: 'text', 
        label: 'Last Name', 
        placeholder: 'Enter your last name',
        validators: [Validators.required]
      },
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
        validators: [Validators.required, Validators.minLength(6)]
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

    
    this.store.select(AuthSelectors.selectIsAuthenticated)
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuth => {
        if (isAuth) {
          this.router.navigate(['/dashboard']);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onFormSubmit(formData: RegisterRequest): void {
    this.store.dispatch(AuthActions.register({ userData: formData }));
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}

