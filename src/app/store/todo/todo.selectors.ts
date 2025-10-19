import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from './todo.state';
import { Priority } from '../../models/todo.model';
import { todoAdapter } from './todo.reducer';

export const selectTodoState = createFeatureSelector<TodoState>('todo');


const {
  selectIds,
  selectEntities,
  selectAll,
  selectTotal,
} = todoAdapter.getSelectors();

export const selectAllTodos = createSelector(
  selectTodoState,
  (state) => {
    return selectAll(state);
  }
);

export const selectTodoEntities = createSelector(
  selectTodoState,
  (state) => {
    return selectEntities(state);
  }
);

export const selectTodoIds = createSelector(
  selectTodoState,
  (state) => {
    return selectIds(state);
  }
);

export const selectTotalTodos = createSelector(
  selectTodoState,
  (state) => {
    return selectTotal(state);
  }
);

export const selectSelectedTodoId = createSelector(
  selectTodoState,
  (state: TodoState) => {
    return state.selectedTodoId;
  }
);

export const selectSelectedTodo = createSelector(
  selectTodoEntities,
  selectSelectedTodoId,
  (entities, selectedId) => {
    return selectedId ? entities[selectedId] : null;
  }
);

export const selectTodoLoading = createSelector(
  selectTodoState,
  (state: TodoState) => {
    return state.isLoading;
  }
);

export const selectTodoError = createSelector(
  selectTodoState,
  (state: TodoState) => {
    return state.error;
  }
);

export const selectTodoFilter = createSelector(
  selectTodoState,
  (state: TodoState) => {
    return state.filter;
  }
);

export const selectFilteredTodos = createSelector(
  selectAllTodos,
  selectTodoFilter,
  (todos, filter) => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.isCompleted);
      case 'completed':
        return todos.filter(todo => todo.isCompleted);
      default:
        return todos;
    }
  }
);

export const selectActiveTodos = createSelector(
  selectAllTodos,
  (todos) => {
    return todos.filter(todo => !todo.isCompleted);
  }
);

export const selectCompletedTodos = createSelector(
  selectAllTodos,
  (todos) => {
    return todos.filter(todo => todo.isCompleted);
  }
);

export const selectActiveTodosCount = createSelector(
  selectActiveTodos,
  (todos) => {
    return todos.length;
  }
);

export const selectCompletedTodosCount = createSelector(
  selectCompletedTodos,
  (todos) => {
    return todos.length;
  }
);

export const selectTodosByPriority = createSelector(
  selectAllTodos,
  (todos) => {
    return {
      [Priority.High]: todos.filter(todo => todo.priority === Priority.High),
      [Priority.Medium]: todos.filter(todo => todo.priority === Priority.Medium),
      [Priority.Low]: todos.filter(todo => todo.priority === Priority.Low)
    };
  }
);

export const selectOverdueTodos = createSelector(
  selectAllTodos,
  (todos) => {
    const now = new Date();
    return todos.filter(todo => 
      todo.dueDate && new Date(todo.dueDate) < now && !todo.isCompleted
    );
  }
);