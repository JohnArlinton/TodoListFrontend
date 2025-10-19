import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TodoFilterComponent } from '../todo/todo-filter';


@Component({
  selector: 'app-todo-filter-demo',
  imports: [CommonModule, TodoFilterComponent],
  template: `
    <div style="max-width: 600px; margin: 20px auto; padding: 20px;">
      <h2>Todo Filter Demo</h2>
      <app-todo-filter
        [activeFilter]="currentFilter"
        [activeCount]="activeTodosCount"
        [completedCount]="completedTodosCount"
        [totalCount]="totalTodosCount"
        (filterChange)="onFilterChange($event)">
      </app-todo-filter>
      
      <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 4px;">
        <h3>Filter State:</h3>
        <div><strong>Current Filter:</strong> {{ currentFilter }}</div>
        <div><strong>Active Todos:</strong> {{ activeTodosCount }}</div>
        <div><strong>Completed Todos:</strong> {{ completedTodosCount }}</div>
        <div><strong>Total Todos:</strong> {{ totalTodosCount }}</div>
        <div><strong>Filter Changes:</strong> {{ filterChangeCount }}</div>
      </div>
    </div>
  `
})
class TodoFilterDemo {
  currentFilter: 'all' | 'active' | 'completed' = 'all';
  activeTodosCount = 0;
  completedTodosCount = 0;
  totalTodosCount = 0;
  filterChangeCount = 0;

  onFilterChange(filter: 'all' | 'active' | 'completed') {
    this.currentFilter = filter;
    this.filterChangeCount++;
  }
}

const meta: Meta<TodoFilterDemo> = {
  title: 'Components/Todo/TodoFilter',
  component: TodoFilterDemo,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, TodoFilterComponent],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<TodoFilterDemo>;

export const AllFilter: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 5,
    completedTodosCount: 3,
    totalTodosCount: 8,
  },
};

export const ActiveFilter: Story = {
  args: {
    currentFilter: 'active',
    activeTodosCount: 5,
    completedTodosCount: 3,
    totalTodosCount: 8,
  },
};

export const CompletedFilter: Story = {
  args: {
    currentFilter: 'completed',
    activeTodosCount: 5,
    completedTodosCount: 3,
    totalTodosCount: 8,
  },
};

export const NoTodos: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 0,
    completedTodosCount: 0,
    totalTodosCount: 0,
  },
};

export const OnlyActiveTodos: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 10,
    completedTodosCount: 0,
    totalTodosCount: 10,
  },
};

export const OnlyCompletedTodos: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 0,
    completedTodosCount: 7,
    totalTodosCount: 7,
  },
};

export const LargeCounts: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 156,
    completedTodosCount: 89,
    totalTodosCount: 245,
  },
};

export const SingleTodo: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 1,
    completedTodosCount: 0,
    totalTodosCount: 1,
  },
};

export const EqualCounts: Story = {
  args: {
    currentFilter: 'all',
    activeTodosCount: 12,
    completedTodosCount: 12,
    totalTodosCount: 24,
  },
};

export const AllFiltersDemo: Story = {
  render: () => ({
    template: `
      <div style="max-width: 800px; margin: 20px auto; padding: 20px;">
        <h2>All Filter States</h2>
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div>
            <h3>All Filter (Active)</h3>
            <app-todo-filter
              activeFilter="all"
              [activeCount]="5"
              [completedCount]="3"
              [totalCount]="8">
            </app-todo-filter>
          </div>
          
          <div>
            <h3>Active Filter (Active)</h3>
            <app-todo-filter
              activeFilter="active"
              [activeCount]="5"
              [completedCount]="3"
              [totalCount]="8">
            </app-todo-filter>
          </div>
          
          <div>
            <h3>Completed Filter (Active)</h3>
            <app-todo-filter
              activeFilter="completed"
              [activeCount]="5"
              [completedCount]="3"
              [totalCount]="8">
            </app-todo-filter>
          </div>
        </div>
      </div>
    `,
  }),
};

export const ResponsiveDemo: Story = {
  render: () => ({
    template: `
      <div style="padding: 20px;">
        <h2>Responsive Filter</h2>
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div style="width: 100%; max-width: 800px;">
            <h3>Desktop View</h3>
            <app-todo-filter
              activeFilter="all"
              [activeCount]="15"
              [completedCount]="8"
              [totalCount]="23">
            </app-todo-filter>
          </div>
          
          <div style="width: 100%; max-width: 400px;">
            <h3>Mobile View</h3>
            <app-todo-filter
              activeFilter="active"
              [activeCount]="15"
              [completedCount]="8"
              [totalCount]="23">
            </app-todo-filter>
          </div>
        </div>
      </div>
    `,
  }),
};