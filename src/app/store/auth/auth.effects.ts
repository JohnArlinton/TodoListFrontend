import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, tap } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {}

  login$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap(action =>
        this.authService.login(action.credentials).pipe(
          map(response => {
            if (response.success && response.data) {
              return AuthActions.loginSuccess({
                user: response.data.user,
                token: response.data.token
              });
            } else {
              return AuthActions.loginFailure({
                error: response.message || 'Login failed'
              });
            }
          }),
          catchError(error =>
            of(AuthActions.loginFailure({
              error: error.error?.message || 'Login failed'
            }))
          )
        )
      )
    );
  });

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      exhaustMap(action =>
        this.authService.register(action.userData).pipe(
          map(response => {
            if (response.success && response.data) {
              return AuthActions.registerSuccess({
                user: response.data.user,
                token: response.data.token
              });
            } else {
              return AuthActions.registerFailure({
                error: response.message || 'Registration failed'
              });
            }
          }),
          catchError(error =>
            of(AuthActions.registerFailure({
              error: error.error?.message || 'Registration failed'
            }))
          )
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => {
        this.router.navigate(['/dashboard']);
      })
    ),
    { dispatch: false }
  );

  registerSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.registerSuccess),
      tap(() => {
        this.router.navigate(['/dashboard']);
      })
    ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        this.authService.logout();
        this.router.navigate(['/login']);
      })
    ),
    { dispatch: false }
  );

  loadUserFromToken$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadUserFromToken),
      exhaustMap(() => {
        const token = this.authService.getToken();
        if (!token) {
          return of(AuthActions.loadUserFromTokenFailure({
            error: 'No token found'
          }));
        }

        const user = this.authService.getCurrentUser();
        if (user) {
          return of(AuthActions.loadUserFromTokenSuccess({ user }));
        } else {
          return of(AuthActions.loadUserFromTokenFailure({
            error: 'No user data found'
          }));
        }
      })
    )
  );
}