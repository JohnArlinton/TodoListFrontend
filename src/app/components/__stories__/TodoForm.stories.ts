import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { TodoForm } from '../todo/todo-form';
import { TodoItem, Priority } from '../../models/todo.model';


@Component({
  selector: 'app-todo-form-demo',
  imports: [CommonModule, ReactiveFormsModule, TodoForm],
  template: `
    <div style="max-width: 600px; margin: 20px auto; padding: 20px;">
      <h2>Todo Form Demo</h2>
      <app-todo-form
        [visible]="visible"
        [todo]="todo"
        [loading]="loading"
        [errorMessage]="errorMessage"
        (save)="onSave($event)"
        (cancel)="onCancel()">
      </app-todo-form>
      
      <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 4px;">
        <h3>Form Events:</h3>
        <div><strong>Last Save:</strong> {{ lastSave | json }}</div>
        <div><strong>Cancel Count:</strong> {{ cancelCount }}</div>
      </div>
    </div>
  `
})
class TodoFormDemo {
  visible = true;
  todo: TodoItem | null = null;
  loading = false;
  errorMessage = '';
  lastSave: any = null;
  cancelCount = 0;

  onSave(data: any) {
    this.lastSave = data;
  }

  onCancel() {
    this.cancelCount++;
  }
}

const meta: Meta<TodoFormDemo> = {
  title: 'Components/Todo/TodoForm',
  component: TodoFormDemo,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, ReactiveFormsModule, TodoForm],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<TodoFormDemo>;


const sampleTodo: TodoItem = {
  id: '1',
  title: 'Complete project documentation',
  description: 'Write comprehensive documentation for the todo application including API docs and user guide',
  isCompleted: false,
  priority: Priority.High,
  dueDate: '2024-12-31',
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z'
};

const completedTodo: TodoItem = {
  id: '2',
  title: 'Setup development environment',
  description: 'Install Node.js, Angular CLI, and configure the development workspace',
  isCompleted: true,
  priority: Priority.Medium,
  dueDate: '2024-01-10',
  createdAt: '2024-01-05T09:00:00Z',
  updatedAt: '2024-01-10T15:30:00Z',
  completedAt: '2024-01-10T15:30:00Z'
};

export const AddNewTodo: Story = {
  args: {
    visible: true,
    todo: null,
    loading: false,
    errorMessage: '',
  },
};

export const EditExistingTodo: Story = {
  args: {
    visible: true,
    todo: sampleTodo,
    loading: false,
    errorMessage: '',
  },
};

export const EditCompletedTodo: Story = {
  args: {
    visible: true,
    todo: completedTodo,
    loading: false,
    errorMessage: '',
  },
};

export const LoadingState: Story = {
  args: {
    visible: true,
    todo: sampleTodo,
    loading: true,
    errorMessage: '',
  },
};

export const WithError: Story = {
  args: {
    visible: true,
    todo: null,
    loading: false,
    errorMessage: 'Failed to save todo. Please check your connection and try again.',
  },
};

export const ValidationError: Story = {
  args: {
    visible: true,
    todo: null,
    loading: false,
    errorMessage: 'Title is required and must be at least 3 characters long.',
  },
};

export const FormHidden: Story = {
  args: {
    visible: false,
    todo: null,
    loading: false,
    errorMessage: '',
  },
};

export const LongDescription: Story = {
  args: {
    visible: true,
    todo: {
      ...sampleTodo,
      description: 'This is a very long description that demonstrates how the form handles extensive text content. It includes multiple sentences and should show how the textarea expands and handles word wrapping. The description can contain detailed information about the task, including steps to complete, resources needed, and any special considerations that need to be taken into account when working on this particular todo item.',
    },
    loading: false,
    errorMessage: '',
  },
};

export const HighPriorityWithDueDate: Story = {
  args: {
    visible: true,
    todo: {
      id: '3',
      title: 'Critical bug fix',
      description: 'Fix the authentication issue that is preventing users from logging in',
      isCompleted: false,
      priority: Priority.High,
      dueDate: '2024-01-20',
      createdAt: '2024-01-15T14:00:00Z',
      updatedAt: '2024-01-15T14:00:00Z'
    },
    loading: false,
    errorMessage: '',
  },
};

export const LowPriorityNoDueDate: Story = {
  args: {
    visible: true,
    todo: {
      id: '4',
      title: 'Organize desk',
      description: '',
      isCompleted: false,
      priority: Priority.Low,
      dueDate: undefined,
      createdAt: '2024-01-15T16:00:00Z',
      updatedAt: '2024-01-15T16:00:00Z'
    },
    loading: false,
    errorMessage: '',
  },
};