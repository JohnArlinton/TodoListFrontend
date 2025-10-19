import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TodoItem, CreateTodoRequest, UpdateTodoRequest, TodoResponse, Priority } from '../models';
import { AuthService } from './auth.service';
import { map } from 'rxjs/operators';
import { environment } from './environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly API_URL = environment.apiTodoUrl;

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }

  getAllTodos(isCompleted?: boolean, priority?: Priority): Observable<TodoItem[]> {
    let params = new HttpParams();

    if (isCompleted !== undefined) {
      params = params.set('isCompleted', isCompleted.toString());
    }

    if (priority !== undefined) {
      params = params.set('priority', priority.toString());
    }

    return this.http
      .get<TodoResponse>(this.API_URL, {
        headers: this.getHeaders(),
        params,
      })
      .pipe(
        map((response: TodoResponse) => {
          if (!response.success) {
            throw new Error(response.message || 'Failed to load todos');
          }
          const data = response.data;
          if (Array.isArray(data)) {
            return data;
          }
          return data ? [data] : [];
        })
      );
  }

  getTodoById(id: string): Observable<TodoResponse> {
    return this.http.get<TodoResponse>(`${this.API_URL}/${id}`, {
      headers: this.getHeaders(),
    });
  }

  createTodo(todo: CreateTodoRequest): Observable<TodoResponse> {
    return this.http.post<TodoResponse>(this.API_URL, todo, {
      headers: this.getHeaders(),
    });
  }

  updateTodo(id: string, todo: UpdateTodoRequest): Observable<TodoResponse> {
    return this.http.put<TodoResponse>(`${this.API_URL}/${id}`, todo, {
      headers: this.getHeaders(),
    });
  }

  deleteTodo(id: string): Observable<TodoResponse> {
    return this.http.delete<TodoResponse>(`${this.API_URL}/${id}`, {
      headers: this.getHeaders(),
    });
  }

  toggleTodoCompletion(todo: TodoItem): Observable<TodoResponse> {
    const updateRequest: UpdateTodoRequest = {
      title: todo.title,
      description: todo.description,
      isCompleted: !todo.isCompleted,
      priority: todo.priority,
      dueDate: todo.dueDate,
    };

    return this.updateTodo(todo.id, updateRequest);
  }
}
