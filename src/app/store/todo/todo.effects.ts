import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { TodoService } from '../../services/todo.service';
import { TodoItem } from '../../models/todo.model';
import * as TodoActions from './todo.actions';

@Injectable()
export class TodoEffects {
  private actions$ = inject(Actions);
  private todoService = inject(TodoService);

  constructor() {}

  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.loadTodos),
      switchMap(() =>
        this.todoService.getAllTodos().pipe(
          map((todos: TodoItem[]) => TodoActions.loadTodosSuccess({ todos })),
          catchError(error =>
            of(TodoActions.loadTodosFailure({
              error: error?.message || 'Failed to load todos'
            }))
          )
        )
      )
    )
  );

  createTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.createTodo),
      switchMap(action =>
        this.todoService.createTodo(action.todo).pipe(
          map(response => {
            const todoItem = Array.isArray(response.data) ? response.data[0] : response.data;
            if (!todoItem) {
              throw new Error('No todo item returned from create operation');
            }
            return TodoActions.createTodoSuccess({ todo: todoItem });
          }),
          catchError(error => {
            return of(TodoActions.createTodoFailure({ error: error.message }));
          })
        )
      )
    )
  );

  reloadTodosAfterCreate$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.createTodoSuccess),
      map(() => TodoActions.loadTodos())
    )
  );

  updateTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.updateTodo),
      switchMap(({ id, todo }) => {
        return this.todoService.updateTodo(id, todo).pipe(
          map(response => {
            const todoItem = Array.isArray(response.data) ? response.data[0] : response.data;
            if (!todoItem) {
              throw new Error('No todo item returned from update operation');
            }
            return TodoActions.updateTodoSuccess({ todo: todoItem });
          }),
          catchError(error => {
            return of(TodoActions.updateTodoFailure({ 
              error: error.message || 'Failed to update todo' 
            }));
          })
        );
      })
    )
  );

  deleteTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.deleteTodo),
      switchMap(({ id }) => {
        return this.todoService.deleteTodo(id).pipe(
          map(() => {
            return TodoActions.deleteTodoSuccess({ id });
          }),
          catchError(error => {
            return of(TodoActions.deleteTodoFailure({ 
              error: error.message || 'Failed to delete todo' 
            }));
          })
        );
      })
    )
  );

  toggleTodoCompletion$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.toggleTodoCompletion),
      switchMap(({ todo }) => {
        const updateRequest = {
          title: todo.title,
          description: todo.description,
          priority: todo.priority,
          dueDate: todo.dueDate,
          isCompleted: !todo.isCompleted
        };
        
        return this.todoService.updateTodo(todo.id, updateRequest).pipe(
          map(response => TodoActions.toggleTodoCompletionSuccess({ todo: response.data as TodoItem })),
          catchError(error => of(TodoActions.toggleTodoCompletionFailure({ 
            error: error.message || 'Failed to toggle todo completion' 
          })))
        );
      })
    )
  );
}