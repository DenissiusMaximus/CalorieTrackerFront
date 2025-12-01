import type {
  LoginGraphQLResponse,
  RefreshTokenGraphQLResponse,
  RegisterGraphQLResponse,
  LoginExistsGraphQLResponse,
  LoginInput,
  RegisterInput,
  UserInfoGraphQLResponse,
  LogoutInput,
  GetCalorieLimitByDateGraphQLResponse,
} from "../../utils/types";

export interface IAuthRepository {
  login(input: LoginInput): Promise<LoginGraphQLResponse>;

  register(input: RegisterInput): Promise<RegisterGraphQLResponse>;

  refreshToken(refreshToken: string): Promise<RefreshTokenGraphQLResponse>;

  logout(input: LogoutInput): Promise<void>;
}
