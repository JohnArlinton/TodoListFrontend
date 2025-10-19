import { AuthState } from "./auth/auth.state";
import { TodoState } from "./todo/todo.state";

export interface AppState {
  auth: AuthState;
  todo: TodoState;
}