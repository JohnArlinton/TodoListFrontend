import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Button } from '../shared/button';
import { ErrorMessage } from '../shared/error-message';
import { TodoItem } from '../../models/todo.model';

export interface TodoFormData {
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}

@Component({
  selector: 'app-todo-form',
  imports: [CommonModule, ReactiveFormsModule, Button, ErrorMessage],
  template: `
    <div class="todo-form-container" [class.visible]="visible">
      <form [formGroup]="todoForm" (ngSubmit)="onSubmit()" class="todo-form">
        <h3 class="form-title">{{ isEditing ? 'Edit Todo' : 'Add New Todo' }}</h3>
        
        <div class="form-row">
          <div class="form-group">
            <label for="title" class="form-label">Title *</label>
            <input
              id="title"
              type="text"
              formControlName="title"
              placeholder="Enter todo title"
              class="form-input"
              [class.error]="todoForm.get('title')?.invalid && todoForm.get('title')?.touched"
            />
            <app-error-message
              *ngIf="todoForm.get('title')?.invalid && todoForm.get('title')?.touched"
              [messages]="getFieldErrors('title')"
            ></app-error-message>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="priority" class="form-label">Priority</label>
            <select
              id="priority"
              formControlName="priority"
              class="form-select"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div class="form-group">
            <label for="dueDate" class="form-label">Due Date</label>
            <input
              id="dueDate"
              type="date"
              formControlName="dueDate"
              class="form-input"
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group full-width">
            <label for="description" class="form-label">Description</label>
            <textarea
              id="description"
              formControlName="description"
              placeholder="Enter todo description"
              rows="3"
              class="form-textarea"
            ></textarea>
          </div>
        </div>

        <app-error-message
          *ngIf="errorMessage"
          [message]="errorMessage"
        ></app-error-message>

        <div class="form-actions">
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="loading"
            data-testid="todo-submit"
          >
            {{ loading ? 'Saving...' : (isEditing ? 'Update Todo' : 'Add Todo') }}
          </button>

          <button
            type="button"
            class="btn btn-secondary"
            (click)="onCancel()"
            data-testid="todo-cancel"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .todo-form-container {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .todo-form-container.visible {
      display: flex;
    }

    .todo-form {
      background: white;
      border-radius: 0.5rem;
      padding: 2rem;
      width: 100%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .form-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 1.5rem 0;
      text-align: center;
    }

    .form-row {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .form-group {
      flex: 1;
    }

    .form-group.full-width {
      flex: 1 1 100%;
    }

    .form-label {
      display: block;
      font-weight: 500;
      color: #374151;
      margin-bottom: 0.5rem;
    }

    .form-input,
    .form-select,
    .form-textarea {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      font-size: 1rem;
      transition: border-color 0.2s ease-in-out;
    }

    .form-input:focus,
    .form-select:focus,
    .form-textarea:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .form-input.error,
    .form-select.error,
    .form-textarea.error {
      border-color: #ef4444;
    }

    .form-textarea {
      resize: vertical;
      min-height: 80px;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid #e5e7eb;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border-radius: 0.375rem;
      font-weight: 500;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.2s ease;
      border: none;
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-primary {
      background-color: #3b82f6;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #2563eb;
    }

    .btn-secondary {
      background-color: #6b7280;
      color: white;
    }

    .btn-secondary:hover:not(:disabled) {
      background-color: #4b5563;
    }

    @media (max-width: 640px) {
      .form-row {
        flex-direction: column;
      }

      .form-actions {
        flex-direction: column-reverse;
      }

      .todo-form {
        padding: 1rem;
        margin: 0.5rem;
      }
    }
  `]
})
export class TodoForm implements OnInit, OnChanges {
  @Input() visible: boolean = false;
  @Input() todo: TodoItem | null = null;
  @Input() loading: boolean = false;
  @Input() errorMessage: string = '';

  @Output() save = new EventEmitter<TodoFormData>();
  @Output() cancel = new EventEmitter<void>();

  todoForm!: FormGroup;
  isEditing: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['todo'] && this.todoForm) {
      this.updateForm();
    }
  }

  private initializeForm(): void {
    this.todoForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(1)]],
      description: [''],
      priority: ['Medium'],
      dueDate: ['']
    });

    this.updateForm();
  }

  private updateForm(): void {
    this.isEditing = !!this.todo;
    
    if (this.todo) {
      this.todoForm.patchValue({
        title: this.todo.title,
        description: this.todo.description,
        priority: this.mapPriorityToString(this.todo.priority),
        dueDate: this.todo.dueDate ? this.formatDateForInput(this.todo.dueDate) : ''
      });
    } else {
      this.todoForm.reset({
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: ''
      });
    }
  }

  private mapPriorityToString(priority: number): string {
    switch (priority) {
      case 1:
        return 'Low';
      case 2:
        return 'Medium';
      case 3:
        return 'High';
      default:
        return 'Medium';
    }
  }

  onSubmit(): void {
    if (this.todoForm.invalid) {
      Object.values(this.todoForm.controls).forEach(control => control.markAsTouched());
      return;
    }
    const formData: TodoFormData = this.todoForm.value;
    this.save.emit(formData);
  }

  onCancel(): void {
    this.cancel.emit();
    this.todoForm.reset({
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: ''
    });
  }

  getFieldErrors(fieldName: string): string[] {
    const field = this.todoForm.get(fieldName);
    const errors: string[] = [];

    if (field?.errors) {
      if (field.errors['required']) {
        errors.push(`${this.getFieldDisplayName(fieldName)} is required`);
      }
      if (field.errors['minlength']) {
        errors.push(`${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters`);
      }
    }

    return errors;
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      title: 'Title',
      description: 'Description',
      priority: 'Priority',
      dueDate: 'Due Date'
    };
    return displayNames[fieldName] || fieldName;
  }

  private formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  }
}