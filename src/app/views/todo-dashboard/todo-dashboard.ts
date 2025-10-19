import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil, map, distinctUntilChanged } from 'rxjs/operators';
import { ChangeDetectorRef } from '@angular/core';
import { Actions, ofType } from '@ngrx/effects';

import { AppState } from '../../store/app.state';
import { TodoItem, UpdateTodoRequest, CreateTodoRequest, Priority } from '../../models/todo.model';
import { TodoItemComponent } from '../../components/todo/todo-item';
import { TodoForm } from '../../components/todo/todo-form';
import { TodoFilterComponent } from '../../components/todo/todo-filter';

import { Button } from '../../components/shared/button';
import { ErrorMessage } from '../../components/shared/error-message';
import { LoadingSpinner } from '../../components/shared/loading-spinner';

import { 
  selectAllTodos,
  selectTodoLoading, 
  selectTodoError, 
  selectTodoFilter
} from '../../store/todo/todo.selectors';
import { 
  loadTodos, 
  createTodo, 
  updateTodo, 
  deleteTodo, 
  toggleTodoCompletion, 
  setFilter,
  createTodoSuccess,
  updateTodoSuccess
} from '../../store/todo/todo.actions';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-todo-dashboard',
  imports: [
    CommonModule,
    Button,
    ErrorMessage,
    LoadingSpinner,
    TodoItemComponent,
    TodoForm,
    TodoFilterComponent
  ],
  templateUrl: './todo-dashboard.html',
  styleUrls: ['./todo-dashboard.css']
})
export class TodoDashboardComponent implements OnInit, OnDestroy {
  todos: TodoItem[] = [];
  isLoading = false;
  error: string | null = null;
  showTodoForm = false;
  editingTodo: TodoItem | null = null;
  currentFilter: 'all' | 'active' | 'completed' = 'all';
  
  get totalTodosCount(): number {
    return this.todos.length;
  }

  get activeTodosCount(): number {
    return this.todos.filter(todo => !todo.isCompleted).length;
  }

  get completedTodosCount(): number {
    return this.todos.filter(todo => todo.isCompleted).length;
  }
  
  private destroy$ = new Subject<void>();

  constructor(
    private store: Store<AppState>,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private actions$: Actions
  ) {}

  ngOnInit(): void {
    this.checkAuthentication();
    this.initializeObservables();
    this.subscribeToCreateSuccess();
    this.subscribeToUpdateSuccess();
    this.loadTodos();
  }

  private loadTodos(): void {
    this.store.dispatch(loadTodos());
  }

  private subscribeToCreateSuccess(): void {
    this.actions$
      .pipe(
        ofType(createTodoSuccess),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.closeTodoForm();
        this.cdr.detectChanges();
      });
  }

  private subscribeToUpdateSuccess(): void {
    this.actions$
      .pipe(
        ofType(updateTodoSuccess),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.closeTodoForm();
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeObservables(): void {
    
    const todos$ = this.store.select(selectAllTodos);
    const loading$ = this.store.select(selectTodoLoading);
    const error$ = this.store.select(selectTodoError);
    const filter$ = this.store.select(selectTodoFilter);

    const filteredTodos$ = combineLatest([todos$, filter$]).pipe(
      map(([todos, filter]) => {
        switch (filter) {
          case 'active':
            return todos.filter(todo => !todo.isCompleted);
          case 'completed':
            return todos.filter(todo => todo.isCompleted);
          default:
            return todos;
        }
      })
    );

    filteredTodos$
      .pipe(takeUntil(this.destroy$))
      .subscribe(todos => {        
        this.todos = todos;
        this.cdr.detectChanges();
      });

    loading$
      .pipe(
        takeUntil(this.destroy$),
        distinctUntilChanged()
      )
      .subscribe(loading => {
        this.isLoading = loading;
        this.cdr.detectChanges();
      });

    error$
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => {
        this.error = error;
        this.cdr.detectChanges();
      });
  }

  private checkAuthentication(): void {
    const isAuthenticated = this.authService.isAuthenticated();
    const currentUser = this.authService.getCurrentUser();

    if (!isAuthenticated || !currentUser) {
      this.router.navigate(['/login']);
      return;
    }
  }

  showAddTodoForm(): void {
    this.showTodoForm = true;
    this.editingTodo = null;
  }

  onEditTodo(todoItem: TodoItem): void {
    this.editingTodo = todoItem;
    this.showTodoForm = true;
  }

  onDeleteTodo(id: string): void {
    this.store.dispatch(deleteTodo({ id }));
  }

  onToggleTodo(todo: TodoItem): void {
    this.store.dispatch(toggleTodoCompletion({ todo }));
  }

  onToggleComplete(todo: TodoItem): void {
    this.store.dispatch(toggleTodoCompletion({ todo }));
  }

  onSaveTodo(todoData: any): void {
    
    const mapPriorityToEnum = (priority: string): Priority => {
      switch (priority) {
        case 'Low':
          return Priority.Low;
        case 'Medium':
          return Priority.Medium;
        case 'High':
          return Priority.High;
        default:
          return Priority.Medium;
      }
    };

    if (this.editingTodo) {
      
      const updateRequest: UpdateTodoRequest = {
        title: todoData.title,
        description: todoData.description,
        isCompleted: this.editingTodo.isCompleted,
        priority: mapPriorityToEnum(todoData.priority),
        dueDate: todoData.dueDate ? todoData.dueDate : undefined
      };

      this.store.dispatch(updateTodo({ 
        id: this.editingTodo.id, 
        todo: updateRequest 
      }));
    } else {
      
      const createRequest: CreateTodoRequest = {
        title: todoData.title,
        description: todoData.description,
        priority: mapPriorityToEnum(todoData.priority),
        dueDate: todoData.dueDate ? todoData.dueDate : undefined
      };
      
      this.store.dispatch(createTodo({ todo: createRequest }));
    }
  }

  onCancelTodoForm(): void {
    this.closeTodoForm();
  }

  private resetForm(): void {
    this.editingTodo = null;
    this.showTodoForm = false;
  }

  private closeTodoForm(): void {
    this.showTodoForm = false;
    this.editingTodo = null;
  }

  onFilterChange(filter: 'all' | 'active' | 'completed'): void {
    this.currentFilter = filter;
    this.store.dispatch(setFilter({ filter }));
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.onFilterChange(filter);
  }

  logout(): void {
    
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
