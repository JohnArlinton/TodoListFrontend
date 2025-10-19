import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { FormField } from '../shared/form-field';

const meta: Meta<FormField> = {
  title: 'Components/Shared/FormField',
  component: FormField,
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
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
    },
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    id: {
      control: 'text',
    },
    errorMessages: {
      control: 'object',
    },
  },
};

export default meta;
type Story = StoryObj<FormField>;

export const Default: Story = {
  args: {
    label: 'Default Field',
    type: 'text',
    placeholder: 'Enter text here',
    id: 'default-field',
    errorMessages: [],
  },
};

export const EmailField: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter your email',
    id: 'email-field',
    errorMessages: [],
  },
};

export const PasswordField: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    id: 'password-field',
    errorMessages: [],
  },
};

export const NumberField: Story = {
  args: {
    label: 'Age',
    type: 'number',
    placeholder: 'Enter your age',
    id: 'number-field',
    errorMessages: [],
  },
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter your email',
    id: 'error-field',
    errorMessages: ['This field is required', 'Please enter a valid email address'],
  },
  render: (args) => ({
    props: {
      ...args,
      control: new FormControl('', [Validators.required, Validators.email]),
    },
    template: `
      <div style="width: 300px;">
        <app-form-field 
          [label]="label"
          [type]="type"
          [placeholder]="placeholder"
          [id]="id"
          [formControl]="control"
          [errorMessages]="errorMessages">
        </app-form-field>
        <p style="margin-top: 10px; font-size: 12px; color: #666;">
          This field shows error state when touched and invalid
        </p>
      </div>
    `,
  }),
};

export const RequiredField: Story = {
  args: {
    label: 'Full Name *',
    type: 'text',
    placeholder: 'Enter your full name',
    id: 'required-field',
    errorMessages: ['This field is required'],
  },
  render: (args) => ({
    props: {
      ...args,
      control: new FormControl('', [Validators.required]),
    },
    template: `
      <div style="width: 300px;">
        <app-form-field 
          [label]="label"
          [type]="type"
          [placeholder]="placeholder"
          [id]="id"
          [formControl]="control"
          [errorMessages]="errorMessages">
        </app-form-field>
      </div>
    `,
  }),
};

export const AllFieldTypes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 20px; width: 300px;">
        <app-form-field 
          label="Text Field"
          type="text"
          placeholder="Enter text"
          id="text-demo">
        </app-form-field>
        
        <app-form-field 
          label="Email Field"
          type="email"
          placeholder="Enter email"
          id="email-demo">
        </app-form-field>
        
        <app-form-field 
          label="Password Field"
          type="password"
          placeholder="Enter password"
          id="password-demo">
        </app-form-field>
        
        <app-form-field 
          label="Number Field"
          type="number"
          placeholder="Enter number"
          id="number-demo">
        </app-form-field>
        
        <app-form-field 
          label="Phone Field"
          type="tel"
          placeholder="Enter phone number"
          id="tel-demo">
        </app-form-field>
        
        <app-form-field 
          label="URL Field"
          type="url"
          placeholder="Enter URL"
          id="url-demo">
        </app-form-field>
      </div>
    `,
  }),
};