import { createAction, props } from '@ngrx/store';
import { TodoItem, CreateTodoRequest, UpdateTodoRequest } from '../../models/todo.model';


export const loadTodos = createAction('[Todo] Load Todos');

export const loadTodosSuccess = createAction(
  '[Todo] Load Todos Success',
  props<{ todos: TodoItem[] }>()
);

export const loadTodosFailure = createAction(
  '[Todo] Load Todos Failure',
  props<{ error: string }>()
);


export const createTodo = createAction(
  '[Todo] Create Todo',
  props<{ todo: CreateTodoRequest }>()
);

export const createTodoSuccess = createAction(
  '[Todo] Create Todo Success',
  props<{ todo: TodoItem }>()
);

export const createTodoFailure = createAction(
  '[Todo] Create Todo Failure',
  props<{ error: string }>()
);


export const updateTodo = createAction(
  '[Todo] Update Todo',
  props<{ id: string; todo: UpdateTodoRequest }>()
);

export const updateTodoSuccess = createAction(
  '[Todo] Update Todo Success',
  props<{ todo: TodoItem }>()
);

export const updateTodoFailure = createAction(
  '[Todo] Update Todo Failure',
  props<{ error: string }>()
);


export const deleteTodo = createAction(
  '[Todo] Delete Todo',
  props<{ id: string }>()
);

export const deleteTodoSuccess = createAction(
  '[Todo] Delete Todo Success',
  props<{ id: string }>()
);

export const deleteTodoFailure = createAction(
  '[Todo] Delete Todo Failure',
  props<{ error: string }>()
);


export const toggleTodoCompletion = createAction(
  '[Todo] Toggle Todo Completion',
  props<{ todo: TodoItem }>()
);

export const toggleTodoCompletionSuccess = createAction(
  '[Todo] Toggle Todo Completion Success',
  props<{ todo: TodoItem }>()
);

export const toggleTodoCompletionFailure = createAction(
  '[Todo] Toggle Todo Completion Failure',
  props<{ error: string }>()
);


export const selectTodo = createAction(
  '[Todo] Select Todo',
  props<{ id: string }>()
);


export const setFilter = createAction(
  '[Todo] Set Filter',
  props<{ filter: 'all' | 'active' | 'completed' }>()
);


export const clearTodoError = createAction('[Todo] Clear Error');