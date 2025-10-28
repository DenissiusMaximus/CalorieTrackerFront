import type {
  LoginGraphQLResponse,
  RefreshTokenGraphQLResponse,
  RegisterGraphQLResponse,
  LoginExistsGraphQLResponse,
  LoginInput,
  RegisterInput,
} from "../../utils/types";

export interface IAuthRepository {
  login(input: LoginInput): Promise<LoginGraphQLResponse>;
  register(input: RegisterInput): Promise<RegisterGraphQLResponse>;
  refreshToken(refreshToken: string): Promise<RefreshTokenGraphQLResponse>;
  checkLoginExists(login: string): Promise<LoginExistsGraphQLResponse>;
}
