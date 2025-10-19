import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideZonelessChangeDetection } from '@angular/core';

import { TodoDashboardComponent } from './todo-dashboard';
import { authReducer } from '../../store/auth/auth.reducer';
import { todoReducer } from '../../store/todo/todo.reducer';
import { AuthEffects } from '../../store/auth/auth.effects';
import { TodoEffects } from '../../store/todo/todo.effects';

describe('TodoDashboardComponent', () => {
  let component: TodoDashboardComponent;
  let fixture: ComponentFixture<TodoDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoDashboardComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideRouter([]),
        provideStore({
          auth: authReducer,
          todo: todoReducer
        }),
        provideEffects([AuthEffects, TodoEffects])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
