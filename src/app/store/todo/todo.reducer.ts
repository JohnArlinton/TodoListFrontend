import { createReducer, on } from '@ngrx/store';
import { EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { TodoItem } from '../../models/todo.model';
import { TodoState } from './todo.state';
import * as TodoActions from './todo.actions';

export const todoAdapter: EntityAdapter<TodoItem> = createEntityAdapter<TodoItem>({
  selectId: (todo: TodoItem) => todo.id,
  sortComparer: (a: TodoItem, b: TodoItem) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
});

export const initialState: TodoState = todoAdapter.getInitialState({
  selectedTodoId: null,
  isLoading: false,
  error: null,
  filter: 'all' as const
});

export const todoReducer = createReducer(
  initialState,
  
  
  on(TodoActions.loadTodos, (state) => {
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),
  
  on(TodoActions.loadTodosSuccess, (state, { todos }) => {
    return todoAdapter.setAll(todos, {
      ...state,
      isLoading: false,
      error: null
    });
  }),
  
  on(TodoActions.loadTodosFailure, (state, { error }) => {
    return {
      ...state,
      isLoading: false,
      error
    };
  }),
  
  
  on(TodoActions.createTodo, (state) => {
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),
  
  on(TodoActions.createTodoSuccess, (state, { todo }) => {
    return todoAdapter.addOne(todo, {
      ...state,
      isLoading: false,
      error: null
    });
  }),
  
  on(TodoActions.createTodoFailure, (state, { error }) => {
    return {
      ...state,
      isLoading: false,
      error
    };
  }),
  
  
  on(TodoActions.updateTodo, (state) => {
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),
  
  on(TodoActions.updateTodoSuccess, (state, { todo }) => {
    return todoAdapter.updateOne({
      id: todo.id,
      changes: todo
    }, {
      ...state,
      isLoading: false,
      error: null
    });
  }),
  
  on(TodoActions.updateTodoFailure, (state, { error }) => {
    return {
      ...state,
      isLoading: false,
      error
    };
  }),
  
  
  on(TodoActions.deleteTodo, (state) => {
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),
  
  on(TodoActions.deleteTodoSuccess, (state, { id }) => {
    return todoAdapter.removeOne(id, {
      ...state,
      isLoading: false,
      error: null
    });
  }),
  
  on(TodoActions.deleteTodoFailure, (state, { error }) => {
    return {
      ...state,
      isLoading: false,
      error
    };
  }),
  
  
  on(TodoActions.toggleTodoCompletion, (state) => {
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),
  
  on(TodoActions.toggleTodoCompletionSuccess, (state, { todo }) => {
    return todoAdapter.updateOne({
      id: todo.id,
      changes: { isCompleted: todo.isCompleted }
    }, {
      ...state,
      isLoading: false,
      error: null
    });
  }),
  
  on(TodoActions.toggleTodoCompletionFailure, (state, { error }) => {
    return {
      ...state,
      isLoading: false,
      error
    };
  }),
  
  
  on(TodoActions.selectTodo, (state, { id }) => {
    return {
      ...state,
      selectedTodoId: id
    };
  }),
  
  
  on(TodoActions.setFilter, (state, { filter }) => {
    return {
      ...state,
      filter
    };
  }),
  
  
  on(TodoActions.clearTodoError, (state) => {
    return {
      ...state,
      error: null
    };
  })
);

export const {
  selectIds,
  selectEntities,
  selectAll,
  selectTotal,
} = todoAdapter.getSelectors();