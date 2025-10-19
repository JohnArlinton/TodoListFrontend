import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ErrorMessage } from '../shared/error-message';

const meta: Meta<ErrorMessage> = {
  title: 'Components/Shared/ErrorMessage',
  component: ErrorMessage,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
    }),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: 'text',
    },
    messages: {
      control: 'object',
    },
  },
};

export default meta;
type Story = StoryObj<ErrorMessage>;

export const SingleMessage: Story = {
  args: {
    message: 'This field is required',
    messages: [],
  },
};

export const ValidationError: Story = {
  args: {
    message: 'Please enter a valid email address',
    messages: [],
  },
};

export const ServerError: Story = {
  args: {
    message: 'Unable to connect to server. Please try again later.',
    messages: [],
  },
};

export const MultipleMessages: Story = {
  args: {
    message: '',
    messages: [
      'Password must be at least 8 characters long',
      'Password must contain at least one uppercase letter',
      'Password must contain at least one number',
      'Password must contain at least one special character'
    ],
  },
};

export const FormValidationErrors: Story = {
  args: {
    message: '',
    messages: [
      'Email is required',
      'Password is required',
      'Please accept the terms and conditions'
    ],
  },
};

export const LoginError: Story = {
  args: {
    message: 'Invalid email or password. Please check your credentials and try again.',
    messages: [],
  },
};

export const NetworkError: Story = {
  args: {
    message: 'Network error occurred. Please check your internet connection and try again.',
    messages: [],
  },
};

export const LongErrorMessage: Story = {
  args: {
    message: 'An unexpected error occurred while processing your request. This could be due to a temporary server issue, network connectivity problems, or invalid data submission. Please verify your information and try again. If the problem persists, please contact our support team for assistance.',
    messages: [],
  },
};

export const MixedErrors: Story = {
  args: {
    message: 'Form submission failed:',
    messages: [
      'Email format is invalid',
      'Password is too weak',
      'Phone number is required'
    ],
  },
};

export const NoError: Story = {
  args: {
    message: '',
    messages: [],
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 20px; border: 1px dashed #ccc;">
        <p style="margin-bottom: 10px; color: #666;">No error state (component should not render):</p>
        <app-error-message [message]="message" [messages]="messages"></app-error-message>
        <p style="margin-top: 10px; font-size: 12px; color: #999;">
          The error message component should be invisible when no errors are present.
        </p>
      </div>
    `,
  }),
};