import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Button } from '../shared/button';
import { FormField } from '../shared/form-field';
import { ErrorMessage } from '../shared/error-message';

export interface AuthFormField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  validators: any[];
}

export interface AuthFormConfig {
  title: string;
  submitButtonText: string;
  fields: AuthFormField[];
  customValidators?: any;
}

@Component({
  selector: 'app-auth-form',
  imports: [CommonModule, ReactiveFormsModule, Button, FormField, ErrorMessage],
  template: `
    <div class="auth-form-container">
      <div class="auth-form-card">
        <h2 class="auth-form-title">{{ config.title }}</h2>
        
        <app-error-message 
          *ngIf="error$ | async as error"
          [message]="error">
        </app-error-message>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form" *ngIf="form">
          <app-form-field
            *ngFor="let field of config.fields"
            [label]="field.label"
            [type]="field.type"
            [placeholder]="field.placeholder"
            [id]="field.name"
            [formControl]="$any(form.get(field.name)!)"
            [control]="$any(form.get(field.name)!)"
            [testId]="field.name"
            [errorMessages]="getFieldErrors(field.name)">
          </app-form-field>

          <app-button
            type="submit"
            variant="primary"
            size="large"
            [disabled]="form.invalid"
            [loading]="(isLoading$ | async) || false"
            class="auth-submit-btn"
            [testId]="'auth-submit'">
            {{ config.submitButtonText }}
          </app-button>
        </form>

        <div *ngIf="!form" class="form-loading">
          <p>Loading form...</p>
        </div>

        <div class="auth-form-footer">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-form-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f9fafb;
      padding: 1rem;
    }

    .auth-form-card {
      background: white;
      padding: 2rem;
      border-radius: 0.5rem;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
    }

    .auth-form-title {
      font-size: 1.875rem;
      font-weight: 700;
      text-align: center;
      color: #1f2937;
      margin-bottom: 2rem;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .auth-submit-btn {
      width: 100%;
    }

    .auth-form-footer {
      margin-top: 1.5rem;
      text-align: center;
    }

    .form-loading {
      text-align: center;
      padding: 2rem;
      color: #6b7280;
    }
  `]
})
export class AuthForm implements OnInit {
  @Input() config!: AuthFormConfig;
  @Input() error$!: Observable<string | null>;
  @Input() isLoading$!: Observable<boolean>;
  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
    this.initializeForm();
  }

  private initializeForm() {
    if (!this.config) {
      return;
    }
    
    if (!this.config.fields) {
      return;
    }

    const formControls: { [key: string]: any } = {};
    
    this.config.fields.forEach(field => {
      formControls[field.name] = ['', field.validators];
    });

    this.form = this.fb.group(formControls, { 
      validators: this.config.customValidators 
    });
  }

  onSubmit() {
    if (this.form && this.form.valid) {
      this.formSubmit.emit(this.form.value);
    }
  }

  getFieldErrors(fieldName: string): string[] {
    if (!this.form) {
      return [];
    }
    
    const control = this.form.get(fieldName);
    const errors: string[] = [];

    if (control && control.errors && control.touched) {
      if (control.errors['required']) {
        errors.push(`${this.getFieldLabel(fieldName)} is required`);
      }
      if (control.errors['email']) {
        errors.push('Please enter a valid email address');
      }
      if (control.errors['minlength']) {
        const minLength = control.errors['minlength'].requiredLength;
        errors.push(`${this.getFieldLabel(fieldName)} must be at least ${minLength} characters`);
      }
      if (control.errors['passwordMismatch']) {
        errors.push('Passwords do not match');
      }
    }

    return errors;
  }

  private getFieldLabel(fieldName: string): string {
    if (!this.config || !this.config.fields) {
      return fieldName;
    }
    
    const field = this.config.fields.find(f => f.name === fieldName);
    return field ? field.label : fieldName;
  }
}