import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { AuthValidators } from '../auth/auth-validators';


@Component({
  selector: 'app-auth-validators-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="validators-demo">
      <h3>Auth Validators Demo</h3>
      
      <div class="demo-section">
        <h4>Password Match Validator</h4>
        <form [formGroup]="passwordMatchForm" class="demo-form">
          <div class="form-group">
            <label for="password">Password</label>
            <input 
              id="password"
              type="password" 
              formControlName="password"
              placeholder="Enter password"
              [class.error]="passwordMatchForm.get('password')?.invalid && passwordMatchForm.get('password')?.touched"
            />
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input 
              id="confirmPassword"
              type="password" 
              formControlName="confirmPassword"
              placeholder="Confirm password"
              [class.error]="passwordMatchForm.get('confirmPassword')?.invalid && passwordMatchForm.get('confirmPassword')?.touched"
            />
            <div class="error-message" *ngIf="passwordMatchForm.get('confirmPassword')?.errors?.['passwordMismatch'] && passwordMatchForm.get('confirmPassword')?.touched">
              Passwords do not match
            </div>
          </div>
          
          <div class="validation-status">
            <span [class]="passwordMatchForm.valid ? 'valid' : 'invalid'">
              Form Status: {{ passwordMatchForm.valid ? 'Valid' : 'Invalid' }}
            </span>
          </div>
        </form>
      </div>

      <div class="demo-section">
        <h4>Strong Password Validator</h4>
        <form [formGroup]="strongPasswordForm" class="demo-form">
          <div class="form-group">
            <label for="strongPassword">Strong Password</label>
            <input 
              id="strongPassword"
              type="password" 
              formControlName="strongPassword"
              placeholder="Enter a strong password"
              [class.error]="strongPasswordForm.get('strongPassword')?.invalid && strongPasswordForm.get('strongPassword')?.touched"
            />
            <div class="password-requirements">
              <div class="requirement" [class.met]="hasNumber">
                ✓ Contains at least one number
              </div>
              <div class="requirement" [class.met]="hasUpper">
                ✓ Contains at least one uppercase letter
              </div>
              <div class="requirement" [class.met]="hasLower">
                ✓ Contains at least one lowercase letter
              </div>
              <div class="requirement" [class.met]="hasSpecial">
                ✓ Contains at least one special character
              </div>
              <div class="requirement" [class.met]="hasMinLength">
                ✓ At least 8 characters long
              </div>
            </div>
          </div>
          
          <div class="validation-status">
            <span [class]="strongPasswordForm.valid ? 'valid' : 'invalid'">
              Password Strength: {{ strongPasswordForm.valid ? 'Strong' : 'Weak' }}
            </span>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .validators-demo {
      max-width: 500px;
      padding: 20px;
      font-family: Arial, sans-serif;
    }
    
    .demo-section {
      margin-bottom: 30px;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    
    .demo-form {
      margin-top: 15px;
    }
    
    .form-group {
      margin-bottom: 15px;
    }
    
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    
    input {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 14px;
    }
    
    input.error {
      border-color: #dc3545;
    }
    
    .error-message {
      color: #dc3545;
      font-size: 12px;
      margin-top: 5px;
    }
    
    .password-requirements {
      margin-top: 10px;
      font-size: 12px;
    }
    
    .requirement {
      color: #dc3545;
      margin: 2px 0;
    }
    
    .requirement.met {
      color: #28a745;
    }
    
    .validation-status {
      margin-top: 15px;
      font-weight: bold;
    }
    
    .valid {
      color: #28a745;
    }
    
    .invalid {
      color: #dc3545;
    }
  `]
})
export class AuthValidatorsDemoComponent implements OnInit {
  passwordMatchForm!: FormGroup;
  strongPasswordForm!: FormGroup;
  
  hasNumber = false;
  hasUpper = false;
  hasLower = false;
  hasSpecial = false;
  hasMinLength = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.passwordMatchForm = this.fb.group({
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: AuthValidators.passwordMatch() });

    this.strongPasswordForm = this.fb.group({
      strongPassword: ['', [Validators.required, AuthValidators.strongPassword()]]
    });

    
    this.strongPasswordForm.get('strongPassword')?.valueChanges.subscribe(value => {
      if (value) {
        this.hasNumber = /[0-9]/.test(value);
        this.hasUpper = /[A-Z]/.test(value);
        this.hasLower = /[a-z]/.test(value);
        this.hasSpecial = /[#?!@$%^&*-]/.test(value);
        this.hasMinLength = value.length >= 8;
      } else {
        this.hasNumber = this.hasUpper = this.hasLower = this.hasSpecial = this.hasMinLength = false;
      }
    });
  }
}

const meta: Meta<AuthValidatorsDemoComponent> = {
  title: 'Components/Auth/AuthValidators',
  component: AuthValidatorsDemoComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, ReactiveFormsModule],
    }),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<AuthValidatorsDemoComponent>;

export const PasswordMatchValidator: Story = {};

export const StrongPasswordValidator: Story = {};