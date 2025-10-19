import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Button } from '../shared/button';

export type TodoFilter = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-filter',
  imports: [CommonModule, Button],
  template: `
    <div class="todo-filter">
      <h3 class="filter-title">Filter Todos</h3>
      <div class="filter-buttons">
        <app-button
          [variant]="activeFilter === 'all' ? 'primary' : 'secondary'"
          size="small"
          (click)="onFilterChange('all')"
          [testId]="'filter-all'"
        >
          All ({{ totalCount }})
        </app-button>

        <app-button
          [variant]="activeFilter === 'active' ? 'primary' : 'secondary'"
          size="small"
          (click)="onFilterChange('active')"
          [testId]="'filter-active'"
        >
          Active ({{ activeCount }})
        </app-button>

        <app-button
          [variant]="activeFilter === 'completed' ? 'primary' : 'secondary'"
          size="small"
          (click)="onFilterChange('completed')"
          [testId]="'filter-completed'"
        >
          Completed ({{ completedCount }})
        </app-button>
      </div>
    </div>
  `,
  styles: [`
    .todo-filter {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      padding: 1rem;
      margin-bottom: 1.5rem;
    }

    .filter-title {
      font-size: 1rem;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 1rem 0;
    }

    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .filter-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class TodoFilterComponent {
  @Input() activeFilter: TodoFilter = 'all';
  @Input() totalCount: number = 0;
  @Input() activeCount: number = 0;
  @Input() completedCount: number = 0;

  @Output() filterChange = new EventEmitter<TodoFilter>();

  onFilterChange(filter: TodoFilter): void {
    this.filterChange.emit(filter);
  }
}