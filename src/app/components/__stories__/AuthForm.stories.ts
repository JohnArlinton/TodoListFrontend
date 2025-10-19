import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { of } from 'rxjs';
import { AuthForm, AuthFormConfig } from '../auth/auth-form';
import { AuthValidators } from '../auth/auth-validators';

const meta: Meta<AuthForm> = {
  title: 'Components/Auth/AuthForm',
  component: AuthForm,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, ReactiveFormsModule],
    }),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    config: {
      control: 'object',
    },
    error$: {
      control: false,
    },
    isLoading$: {
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<AuthForm>;

const loginConfig: AuthFormConfig = {
  title: 'Login',
  submitButtonText: 'Sign In',
  fields: [
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'Enter your email',
      validators: [Validators.required, Validators.email]
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: 'Enter your password',
      validators: [Validators.required, Validators.minLength(6)]
    }
  ]
};

const registerConfig: AuthFormConfig = {
  title: 'Create Account',
  submitButtonText: 'Sign Up',
  fields: [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'Enter your full name',
      validators: [Validators.required, Validators.minLength(2)]
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'Enter your email',
      validators: [Validators.required, Validators.email]
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: 'Enter your password',
      validators: [Validators.required, Validators.minLength(6)]
    },
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      type: 'password',
      placeholder: 'Confirm your password',
      validators: [Validators.required]
    }
  ],
  customValidators: AuthValidators.passwordMatch()
};

export const LoginForm: Story = {
  args: {
    config: loginConfig,
    error$: of(null),
    isLoading$: of(false),
  },
};

export const RegisterForm: Story = {
  args: {
    config: registerConfig,
    error$: of(null),
    isLoading$: of(false),
  },
};

export const WithError: Story = {
  args: {
    config: loginConfig,
    error$: of('Invalid email or password. Please try again.'),
    isLoading$: of(false),
  },
};

export const Loading: Story = {
  args: {
    config: loginConfig,
    error$: of(null),
    isLoading$: of(true),
  },
};