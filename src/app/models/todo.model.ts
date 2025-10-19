export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
  updatedAt?: string;
  completedAt?: string;
}

export enum Priority {
  Low = 1,
  Medium = 2,
  High = 3
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
}

export interface UpdateTodoRequest {
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate?: string;
}

export interface TodoResponse {
  success: boolean;
  message: string;
  data: TodoItem | TodoItem[] | null;
}