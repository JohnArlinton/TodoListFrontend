import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component } from '@angular/core';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="register-container">
      <div class="register-card">
        <h2>Create Account</h2>
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input 
              id="name"
              type="text" 
              formControlName="name"
              [class.error]="registerForm.get('name')?.invalid && registerForm.get('name')?.touched"
              placeholder="Enter your full name"
            />
            <div class="error-message" *ngIf="registerForm.get('name')?.invalid && registerForm.get('name')?.touched">
              <span *ngIf="registerForm.get('name')?.errors?.['required']">Name is required</span>
              <span *ngIf="registerForm.get('name')?.errors?.['minlength']">Name must be at least 2 characters</span>
            </div>
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              id="email"
              type="email" 
              formControlName="email"
              [class.error]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
              placeholder="Enter your email"
            />
            <div class="error-message" *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
              <span *ngIf="registerForm.get('email')?.errors?.['required']">Email is required</span>
              <span *ngIf="registerForm.get('email')?.errors?.['email']">Please enter a valid email</span>
            </div>
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input 
              id="password"
              type="password" 
              formControlName="password"
              [class.error]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
              placeholder="Enter your password"
            />
            <div class="error-message" *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
              <span *ngIf="registerForm.get('password')?.errors?.['required']">Password is required</span>
              <span *ngIf="registerForm.get('password')?.errors?.['minlength']">Password must be at least 8 characters</span>
              <span *ngIf="registerForm.get('password')?.errors?.['pattern']">Password must contain at least one uppercase letter, one lowercase letter, and one number</span>
            </div>
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input 
              id="confirmPassword"
              type="password" 
              formControlName="confirmPassword"
              [class.error]="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched"
              placeholder="Confirm your password"
            />
            <div class="error-message" *ngIf="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched">
              <span *ngIf="registerForm.get('confirmPassword')?.errors?.['required']">Please confirm your password</span>
              <span *ngIf="registerForm.errors?.['passwordMismatch'] && registerForm.get('confirmPassword')?.touched">Passwords do not match</span>
            </div>
          </div>
          
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                formControlName="acceptTerms"
              />
              <span class="checkmark"></span>
              I agree to the <a href="#" (click)="onTermsClick($event)">Terms of Service</a> and <a href="#" (click)="onPrivacyClick($event)">Privacy Policy</a>
            </label>
            <div class="error-message" *ngIf="registerForm.get('acceptTerms')?.invalid && registerForm.get('acceptTerms')?.touched">
              <span *ngIf="registerForm.get('acceptTerms')?.errors?.['required']">You must accept the terms and conditions</span>
            </div>
          </div>
          
          <button 
            type="submit" 
            [disabled]="registerForm.invalid || isLoading"
            class="register-button"
          >
            {{ isLoading ? 'Creating Account...' : 'Create Account' }}
          </button>
          
          <div class="error-message" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>
          
          <div class="success-message" *ngIf="successMessage">
            {{ successMessage }}
          </div>
        </form>
        
        <p class="login-link">
          Already have an account? <a href="#" (click)="onLoginClick($event)">Sign in</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f5f5f5;
      padding: 1rem;
    }
    
    .register-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 450px;
    }
    
    h2 {
      text-align: center;
      margin-bottom: 2rem;
      color: #333;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }
    
    input[type="text"], input[type="email"], input[type="password"] {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    
    input:focus {
      outline: none;
      border-color: #007bff;
    }
    
    input.error {
      border-color: #dc3545;
    }
    
    .checkbox-group {
      margin-bottom: 2rem;
    }
    
    .checkbox-label {
      display: flex;
      align-items: flex-start;
      cursor: pointer;
      font-size: 0.875rem;
      line-height: 1.4;
    }
    
    input[type="checkbox"] {
      margin-right: 0.5rem;
      margin-top: 0.1rem;
    }
    
    .error-message {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    
    .success-message {
      color: #28a745;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    
    .register-button {
      width: 100%;
      padding: 0.75rem;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    
    .register-button:hover:not(:disabled) {
      background-color: #218838;
    }
    
    .register-button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    
    .login-link {
      text-align: center;
      margin-top: 1.5rem;
      color: #666;
    }
    
    .login-link a, .checkbox-label a {
      color: #007bff;
      text-decoration: none;
    }
    
    .login-link a:hover, .checkbox-label a:hover {
      text-decoration: underline;
    }
  `]
})
export class MockRegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      
      
      setTimeout(() => {
        this.isLoading = false;
        this.successMessage = 'Account created successfully! Please check your email to verify your account.';
        
      }, 2000);
    }
  }

  onLoginClick(event: Event) {
    event.preventDefault();
    
  }

  onTermsClick(event: Event) {
    event.preventDefault();
    
  }

  onPrivacyClick(event: Event) {
    event.preventDefault();
    
  }
}

const meta: Meta<MockRegisterComponent> = {
  title: 'Views/Register',
  component: MockRegisterComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        ReactiveFormsModule
      ]
    })
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Register component provides user registration interface with comprehensive form validation and terms acceptance.'
      }
    }
  },
  argTypes: {
    isLoading: {
      description: 'Loading state during registration',
      control: { type: 'boolean' }
    },
    errorMessage: {
      description: 'Error message to display',
      control: { type: 'text' }
    },
    successMessage: {
      description: 'Success message to display',
      control: { type: 'text' }
    }
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<MockRegisterComponent>;

export const Default: Story = {
  args: {
    isLoading: false,
    errorMessage: '',
    successMessage: ''
  }
};

export const Loading: Story = {
  args: {
    isLoading: true,
    errorMessage: '',
    successMessage: ''
  }
};

export const WithError: Story = {
  args: {
    isLoading: false,
    errorMessage: 'Email already exists. Please use a different email address.',
    successMessage: ''
  }
};

export const WithSuccess: Story = {
  args: {
    isLoading: false,
    errorMessage: '',
    successMessage: 'Account created successfully! Please check your email to verify your account.'
  }
};

export const PrefilledForm: Story = {
  args: {
    isLoading: false,
    errorMessage: '',
    successMessage: ''
  },
  play: async ({ canvasElement }) => {
    const canvas = canvasElement;
    const nameInput = canvas.querySelector('#name') as HTMLInputElement;
    const emailInput = canvas.querySelector('#email') as HTMLInputElement;
    const passwordInput = canvas.querySelector('#password') as HTMLInputElement;
    const confirmPasswordInput = canvas.querySelector('#confirmPassword') as HTMLInputElement;
    
    if (nameInput) nameInput.value = 'John Doe';
    if (emailInput) emailInput.value = 'john.doe@example.com';
    if (passwordInput) passwordInput.value = 'Password123';
    if (confirmPasswordInput) confirmPasswordInput.value = 'Password123';
  }
};