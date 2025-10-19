import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component } from '@angular/core';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h2>Login</h2>
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              id="email"
              type="email" 
              formControlName="email"
              [class.error]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
              placeholder="Enter your email"
            />
            <div class="error-message" *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
              <span *ngIf="loginForm.get('email')?.errors?.['required']">Email is required</span>
              <span *ngIf="loginForm.get('email')?.errors?.['email']">Please enter a valid email</span>
            </div>
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input 
              id="password"
              type="password" 
              formControlName="password"
              [class.error]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
              placeholder="Enter your password"
            />
            <div class="error-message" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
              <span *ngIf="loginForm.get('password')?.errors?.['required']">Password is required</span>
              <span *ngIf="loginForm.get('password')?.errors?.['minlength']">Password must be at least 6 characters</span>
            </div>
          </div>
          
          <button 
            type="submit" 
            [disabled]="loginForm.invalid || isLoading"
            class="login-button"
          >
            {{ isLoading ? 'Logging in...' : 'Login' }}
          </button>
          
          <div class="error-message" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>
        </form>
        
        <p class="signup-link">
          Don't have an account? <a href="#" (click)="onSignupClick($event)">Sign up</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f5f5f5;
      padding: 1rem;
    }
    
    .login-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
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
    
    input {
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
    
    .error-message {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    
    .login-button {
      width: 100%;
      padding: 0.75rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    
    .login-button:hover:not(:disabled) {
      background-color: #0056b3;
    }
    
    .login-button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    
    .signup-link {
      text-align: center;
      margin-top: 1.5rem;
      color: #666;
    }
    
    .signup-link a {
      color: #007bff;
      text-decoration: none;
    }
    
    .signup-link a:hover {
      text-decoration: underline;
    }
  `]
})
export class MockLoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      
      setTimeout(() => {
        this.isLoading = false;
        
      }, 2000);
    }
  }

  onSignupClick(event: Event) {
    event.preventDefault();
    
  }
}

const meta: Meta<MockLoginComponent> = {
  title: 'Views/Login',
  component: MockLoginComponent,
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
        component: 'Login component provides user authentication interface with form validation and error handling.'
      }
    }
  },
  argTypes: {
    isLoading: {
      description: 'Loading state during authentication',
      control: { type: 'boolean' }
    },
    errorMessage: {
      description: 'Error message to display',
      control: { type: 'text' }
    }
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<MockLoginComponent>;

export const Default: Story = {
  args: {
    isLoading: false,
    errorMessage: ''
  }
};

export const Loading: Story = {
  args: {
    isLoading: true,
    errorMessage: ''
  }
};

export const WithError: Story = {
  args: {
    isLoading: false,
    errorMessage: 'Invalid email or password. Please try again.'
  }
};

export const PrefilledForm: Story = {
  args: {
    isLoading: false,
    errorMessage: ''
  },
  play: async ({ canvasElement }) => {
    const canvas = canvasElement;
    const emailInput = canvas.querySelector('#email') as HTMLInputElement;
    const passwordInput = canvas.querySelector('#password') as HTMLInputElement;
    
    if (emailInput) emailInput.value = 'user@example.com';
    if (passwordInput) passwordInput.value = 'password123';
  }
};