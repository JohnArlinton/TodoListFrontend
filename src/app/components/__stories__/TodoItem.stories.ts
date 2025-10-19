import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TodoItemComponent } from '../todo/todo-item';
import { TodoItem, Priority } from '../../models/todo.model';


@Component({
  selector: 'app-todo-item-demo',
  imports: [CommonModule, TodoItemComponent],
  template: `
    <div style="max-width: 800px; margin: 20px auto; padding: 20px;">
      <h2>Todo Item Demo</h2>
      <app-todo-item
        [todo]="todo"
        (edit)="onEdit($event)"
        (delete)="onDelete($event)"
        (toggleComplete)="onToggleComplete($event)">
      </app-todo-item>
      
      <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 4px;">
        <h3>Component Events:</h3>
        <div><strong>Last Edit:</strong> {{ lastEdit?.title || 'None' }}</div>
        <div><strong>Last Delete ID:</strong> {{ lastDeleteId || 'None' }}</div>
        <div><strong>Last Toggle:</strong> {{ lastToggle?.title || 'None' }}</div>
      </div>
    </div>
  `
})
class TodoItemDemo {
  todo!: TodoItem;
  lastEdit: TodoItem | null = null;
  lastDeleteId: string | null = null;
  lastToggle: TodoItem | null = null;

  onEdit(todo: TodoItem) {
    this.lastEdit = todo;
  }

  onDelete(id: string) {
    this.lastDeleteId = id;
  }

  onToggleComplete(todo: TodoItem) {
    this.lastToggle = todo;
  }
}

const meta: Meta<TodoItemDemo> = {
  title: 'Components/Todo/TodoItem',
  component: TodoItemDemo,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, TodoItemComponent],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<TodoItemDemo>;


const activeTodo: TodoItem = {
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

const overdueTodo: TodoItem = {
  id: '3',
  title: 'Submit quarterly report',
  description: 'Prepare and submit the Q4 financial report to management',
  isCompleted: false,
  priority: Priority.High,
  dueDate: '2024-01-01', 
  createdAt: '2023-12-15T10:00:00Z',
  updatedAt: '2023-12-15T10:00:00Z'
};

const lowPriorityTodo: TodoItem = {
  id: '4',
  title: 'Organize desk',
  description: '',
  isCompleted: false,
  priority: Priority.Low,
  dueDate: undefined,
  createdAt: '2024-01-15T16:00:00Z',
  updatedAt: '2024-01-15T16:00:00Z'
};

const mediumPriorityTodo: TodoItem = {
  id: '5',
  title: 'Review code changes',
  description: 'Review the pull request for the new authentication feature',
  isCompleted: false,
  priority: Priority.Medium,
  dueDate: '2024-01-25',
  createdAt: '2024-01-15T14:00:00Z',
  updatedAt: '2024-01-15T14:00:00Z'
};

const longTitleTodo: TodoItem = {
  id: '6',
  title: 'This is a very long todo title that demonstrates how the component handles extensive text content and word wrapping',
  description: 'This todo has a very long title to test the UI layout and ensure proper text wrapping and display',
  isCompleted: false,
  priority: Priority.Medium,
  dueDate: '2024-02-15',
  createdAt: '2024-01-15T12:00:00Z',
  updatedAt: '2024-01-15T12:00:00Z'
};

const noDescriptionTodo: TodoItem = {
  id: '7',
  title: 'Quick task',
  description: undefined,
  isCompleted: false,
  priority: Priority.Low,
  dueDate: '2024-01-30',
  createdAt: '2024-01-15T11:00:00Z',
  updatedAt: '2024-01-15T11:00:00Z'
};

export const ActiveHighPriority: Story = {
  args: {
    todo: activeTodo,
  },
};

export const CompletedMediumPriority: Story = {
  args: {
    todo: completedTodo,
  },
};

export const OverdueHighPriority: Story = {
  args: {
    todo: overdueTodo,
  },
};

export const LowPriorityNoDueDate: Story = {
  args: {
    todo: lowPriorityTodo,
  },
};

export const MediumPriorityWithDueDate: Story = {
  args: {
    todo: mediumPriorityTodo,
  },
};

export const LongTitle: Story = {
  args: {
    todo: longTitleTodo,
  },
};

export const NoDescription: Story = {
  args: {
    todo: noDescriptionTodo,
  },
};

export const AllPriorities: Story = {
  render: () => ({
    template: `
      <div style="max-width: 800px; margin: 20px auto; padding: 20px;">
        <h2>All Priority Levels</h2>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <app-todo-item [todo]="highPriorityTodo"></app-todo-item>
          <app-todo-item [todo]="mediumPriorityTodo"></app-todo-item>
          <app-todo-item [todo]="lowPriorityTodo"></app-todo-item>
        </div>
      </div>
    `,
    props: {
      highPriorityTodo: { ...activeTodo, priority: Priority.High },
      mediumPriorityTodo: { ...activeTodo, id: '8', priority: Priority.Medium, title: 'Medium priority task' },
      lowPriorityTodo: { ...activeTodo, id: '9', priority: Priority.Low, title: 'Low priority task' },
    },
  }),
};

export const CompletionStates: Story = {
  render: () => ({
    template: `
      <div style="max-width: 800px; margin: 20px auto; padding: 20px;">
        <h2>Completion States</h2>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <h3>Active Todo</h3>
          <app-todo-item [todo]="activeTodo"></app-todo-item>
          <h3>Completed Todo</h3>
          <app-todo-item [todo]="completedTodo"></app-todo-item>
        </div>
      </div>
    `,
    props: {
      activeTodo: activeTodo,
      completedTodo: completedTodo,
    },
  }),
};

export const DueDateVariations: Story = {
  render: () => ({
    template: `
      <div style="max-width: 800px; margin: 20px auto; padding: 20px;">
        <h2>Due Date Variations</h2>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <h3>Future Due Date</h3>
          <app-todo-item [todo]="futureDueTodo"></app-todo-item>
          <h3>Overdue</h3>
          <app-todo-item [todo]="overdueTodo"></app-todo-item>
          <h3>No Due Date</h3>
          <app-todo-item [todo]="noDueDateTodo"></app-todo-item>
        </div>
      </div>
    `,
    props: {
      futureDueTodo: activeTodo,
      overdueTodo: overdueTodo,
      noDueDateTodo: lowPriorityTodo,
    },
  }),
};