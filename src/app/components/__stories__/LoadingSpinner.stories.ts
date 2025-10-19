import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { LoadingSpinner } from '../shared/loading-spinner';

const meta: Meta<LoadingSpinner> = {
  title: 'Components/Shared/LoadingSpinner',
  component: LoadingSpinner,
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
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    message: {
      control: 'text',
    },
    centered: {
      control: 'boolean',
    },
    inline: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<LoadingSpinner>;

export const Default: Story = {
  args: {
    size: 'medium',
    message: '',
    centered: false,
    inline: false,
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    message: '',
    centered: false,
    inline: false,
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    message: '',
    centered: false,
    inline: false,
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    message: '',
    centered: false,
    inline: false,
  },
};

export const WithMessage: Story = {
  args: {
    size: 'medium',
    message: 'Loading, please wait...',
    centered: false,
    inline: false,
  },
};

export const LoadingData: Story = {
  args: {
    size: 'medium',
    message: 'Loading your data...',
    centered: false,
    inline: false,
  },
};

export const Saving: Story = {
  args: {
    size: 'small',
    message: 'Saving...',
    centered: false,
    inline: true,
  },
};

export const Processing: Story = {
  args: {
    size: 'large',
    message: 'Processing your request...',
    centered: false,
    inline: false,
  },
};

export const Inline: Story = {
  args: {
    size: 'small',
    message: 'Loading',
    centered: false,
    inline: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 20px;">
        <p>This is some text with an inline spinner: <app-loading-spinner [size]="size" [message]="message" [inline]="inline"></app-loading-spinner></p>
        <p>The spinner appears inline with the text content.</p>
      </div>
    `,
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 30px; align-items: center;">
        <div style="text-align: center;">
          <app-loading-spinner size="small"></app-loading-spinner>
          <p style="margin-top: 10px; font-size: 12px;">Small</p>
        </div>
        <div style="text-align: center;">
          <app-loading-spinner size="medium"></app-loading-spinner>
          <p style="margin-top: 10px; font-size: 12px;">Medium</p>
        </div>
        <div style="text-align: center;">
          <app-loading-spinner size="large"></app-loading-spinner>
          <p style="margin-top: 10px; font-size: 12px;">Large</p>
        </div>
      </div>
    `,
  }),
};

export const InButton: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 15px;">
        <button style="padding: 8px 16px; border: 1px solid #ccc; border-radius: 4px; background: #f8f9fa; display: flex; align-items: center; gap: 8px;">
          <app-loading-spinner size="small" inline="true"></app-loading-spinner>
          Loading...
        </button>
        <button style="padding: 10px 20px; border: none; border-radius: 4px; background: #007bff; color: white; display: flex; align-items: center; gap: 8px;">
          <app-loading-spinner size="small" inline="true"></app-loading-spinner>
          Submitting
        </button>
      </div>
    `,
  }),
};

export const FullPageLoading: Story = {
  args: {
    size: 'large',
    message: 'Loading application...',
    centered: true,
    inline: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="position: relative; width: 100vw; height: 100vh; background: rgba(0,0,0,0.1);">
        <app-loading-spinner [size]="size" [message]="message" [centered]="centered"></app-loading-spinner>
        <div style="position: absolute; bottom: 20px; left: 20px; color: #666; font-size: 12px;">
          This demonstrates a full-page loading overlay
        </div>
      </div>
    `,
  }),
  parameters: {
    layout: 'fullscreen',
  },
};