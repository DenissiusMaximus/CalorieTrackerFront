import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
} from "../../utils/types";

export interface IAuthRepository {
  login(input: LoginInput): Promise<AuthResponse>;
  register(input: RegisterInput): Promise<AuthResponse>;
  logout(): Promise<void>;
}
