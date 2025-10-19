import { EntityState } from '@ngrx/entity';
import { TodoItem } from '../../models/todo.model';

export interface TodoState extends EntityState<TodoItem> {
  selectedTodoId: string | null;
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'active' | 'completed';
}