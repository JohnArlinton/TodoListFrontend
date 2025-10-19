import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Button } from '../shared/button';
import { TodoItem, Priority } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [CommonModule, Button],
  template: `
    <div class="todo-item" [class.completed]="todo.isCompleted">
      <div class="todo-content">
        <div class="todo-checkbox-container">
          <input
            type="checkbox"
            [checked]="todo.isCompleted"
            (change)="onToggleComplete()"
            class="todo-checkbox"
          >
        </div>
        
        <div class="todo-details">
          <h4 class="todo-title" [class.completed]="todo.isCompleted">
            {{ todo.title }}
          </h4>
          
          <p *ngIf="todo.description" class="todo-description">
            {{ todo.description }}
          </p>
          
          <div class="todo-meta">
            <span class="priority-badge" [class]="getPriorityClass()">
              {{ getPriorityText() }}
            </span>
            
            <span *ngIf="todo.dueDate" class="due-date">
              📅 Due: {{ formatDate(todo.dueDate) }}
            </span>
            
            <span class="created-date">
              🕒 Created: {{ formatDate(todo.createdAt) }}
            </span>
          </div>
        </div>
      </div>
      
      <div class="todo-actions">
        <app-button
          variant="secondary"
          size="small"
          (click)="onEdit()"
          class="action-btn">
          ✏️ Edit
        </app-button>
        
        <app-button
          variant="danger"
          size="small"
          (click)="onDelete()"
          class="action-btn">
          🗑️ Delete
        </app-button>
      </div>
    </div>
  `,
  styles: [`
    .todo-item {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      background: white;
      margin-bottom: 0.5rem;
      transition: all 0.2s ease;
    }

    .todo-item:hover {
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .todo-item.completed {
      opacity: 0.7;
      background-color: #f9fafb;
    }

    .todo-content {
      display: flex;
      align-items: flex-start;
      flex: 1;
      gap: 0.75rem;
    }

    .todo-checkbox-container {
      padding-top: 0.125rem;
    }

    .todo-checkbox {
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
    }

    .todo-details {
      flex: 1;
    }

    .todo-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 0.5rem 0;
      transition: all 0.2s ease;
    }

    .todo-title.completed {
      text-decoration: line-through;
      color: #6b7280;
    }

    .todo-description {
      color: #6b7280;
      margin: 0 0 0.75rem 0;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .todo-meta {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-size: 0.75rem;
      color: #9ca3af;
      flex-wrap: wrap;
    }

    .priority-badge {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
      font-weight: 500;
      font-size: 0.75rem;
    }

    .priority-low {
      background-color: #dbeafe;
      color: #1e40af;
    }

    .priority-medium {
      background-color: #fef3c7;
      color: #d97706;
    }

    .priority-high {
      background-color: #fee2e2;
      color: #dc2626;
    }

    .due-date, .created-date {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .todo-actions {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      flex-shrink: 0;
    }

    .action-btn {
      font-size: 0.75rem;
      padding: 0.375rem 0.75rem;
    }

    @media (max-width: 640px) {
      .todo-item {
        flex-direction: column;
        gap: 1rem;
      }

      .todo-actions {
        align-self: stretch;
        justify-content: flex-end;
      }

      .todo-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
    }
  `]
})
export class TodoItemComponent {
  @Input() todo!: TodoItem;
  @Output() edit = new EventEmitter<TodoItem>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleComplete = new EventEmitter<TodoItem>();

  onEdit() {
    this.edit.emit(this.todo);
  }

  onDelete() {
    this.delete.emit(this.todo.id);
  }

  onToggleComplete() {
    this.toggleComplete.emit(this.todo);
  }

  getPriorityClass(): string {
    switch (this.todo.priority) {
      case Priority.Low:
        return 'priority-low';
      case Priority.Medium:
        return 'priority-medium';
      case Priority.High:
        return 'priority-high';
      default:
        return 'priority-medium';
    }
  }

  getPriorityText(): string {
    switch (this.todo.priority) {
      case Priority.Low:
        return 'Low';
      case Priority.Medium:
        return 'Medium';
      case Priority.High:
        return 'High';
      default:
        return 'Medium';
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }
    
    if (dateString.includes('T')) {
      return dateString.split('T')[0];
    }
    
    const d = new Date(dateString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}