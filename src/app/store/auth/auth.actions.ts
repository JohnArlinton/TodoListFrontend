import { createAction, props } from '@ngrx/store';
import { LoginRequest, RegisterRequest, User } from '../../models';


export const login = createAction(
  '[Auth] Login',
  props<{ credentials: LoginRequest }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: User; token: string }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);


export const register = createAction(
  '[Auth] Register',
  props<{ userData: RegisterRequest }>()
);

export const registerSuccess = createAction(
  '[Auth] Register Success',
  props<{ user: User; token: string }>()
);

export const registerFailure = createAction(
  '[Auth] Register Failure',
  props<{ error: string }>()
);


export const logout = createAction('[Auth] Logout');


export const loadUserFromToken = createAction('[Auth] Load User From Token');

export const loadUserFromTokenSuccess = createAction(
  '[Auth] Load User From Token Success',
  props<{ user: User }>()
);

export const loadUserFromTokenFailure = createAction(
  '[Auth] Load User From Token Failure',
  props<{ error: string }>()
);


export const clearError = createAction('[Auth] Clear Error');