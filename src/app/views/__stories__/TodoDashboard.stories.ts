import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { provideMockStore } from '@ngrx/store/testing';
import { Component } from '@angular/core';


@Component({
  selector: 'app-todo-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="todo-dashboard">
      <h1>Todo Dashboard</h1>
      <div class="dashboard-content">
        <p>Welcome to your todo dashboard!</p>
        <div class="stats">
          <div class="stat-item">
            <span class="stat-label">Total Todos:</span>
            <span class="stat-value">{{ totalTodos }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Active:</span>
            <span class="stat-value">{{ activeTodos }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Completed:</span>
            <span class="stat-value">{{ completedTodos }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .todo-dashboard {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }
    
    h1 {
      color: #333;
      margin-bottom: 2rem;
    }
    
    .dashboard-content {
      background: #f9f9f9;
      padding: 1.5rem;
      border-radius: 8px;
    }
    
    .stats {
      display: flex;
      gap: 2rem;
      margin-top: 1rem;
    }
    
    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem;
      background: white;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .stat-label {
      font-size: 0.875rem;
      color: #666;
      margin-bottom: 0.5rem;
    }
    
    .stat-value {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }
  `]
})
export class MockTodoDashboardComponent {
  totalTodos = 5;
  activeTodos = 3;
  completedTodos = 2;
}

const meta: Meta<MockTodoDashboardComponent> = {
  title: 'Views/TodoDashboard',
  component: MockTodoDashboardComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        ReactiveFormsModule
      ],
      providers: [
        provideMockStore({
          initialState: {
            todos: {
              todos: [],
              isLoading: false,
              error: null,
              filter: 'all'
            },
            auth: {
              user: { id: '1', email: 'test@example.com', name: 'Test User' },
              isAuthenticated: true
            }
          }
        })
      ]
    })
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'TodoDashboard component displays the main todo management interface with filtering, CRUD operations, and statistics.'
      }
    }
  },
  argTypes: {
    totalTodos: {
      description: 'Total number of todos',
      control: { type: 'number' }
    },
    activeTodos: {
      description: 'Number of active todos',
      control: { type: 'number' }
    },
    completedTodos: {
      description: 'Number of completed todos',
      control: { type: 'number' }
    }
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<MockTodoDashboardComponent>;

export const Default: Story = {
  args: {
    totalTodos: 5,
    activeTodos: 3,
    completedTodos: 2
  }
};

export const Empty: Story = {
  args: {
    totalTodos: 0,
    activeTodos: 0,
    completedTodos: 0
  }
};

export const ManyTodos: Story = {
  args: {
    totalTodos: 25,
    activeTodos: 15,
    completedTodos: 10
  }
};

export const AllCompleted: Story = {
  args: {
    totalTodos: 8,
    activeTodos: 0,
    completedTodos: 8
  }
};