import { axiosGraph } from "../../utils/axios";
import {
  LOGIN_MUTATION,
  REGISTER_MUTATION,
  REFRESH_TOKEN_MUTATION,
  LOGIN_EXISTS_QUERY,
  GET_USER_INFO_QUERY,
  LOGOUT_MUTATION, ADD_CALORIE_LIMIT_MUTATION,
} from "../../utils/gql";
import type {
  LoginGraphQLResponse,
  RefreshTokenGraphQLResponse,
  RegisterGraphQLResponse,
  LoginInput,
  RegisterInput,
  LoginExistsGraphQLResponse,
  UserInfoGraphQLResponse,
  LogoutInput, AddCalorieLimitGraphQLResponse,
} from "../../utils/types";
import type { IAuthRepository } from "./IAuthRepository";

export class AuthRepository implements IAuthRepository {
  async login(input: LoginInput): Promise<LoginGraphQLResponse> {
    return await axiosGraph<LoginGraphQLResponse>(LOGIN_MUTATION, input);
  }

  async register(input: RegisterInput): Promise<RegisterGraphQLResponse> {
    return await axiosGraph<RegisterGraphQLResponse>(REGISTER_MUTATION, input);
  }

  async refreshToken(
    refreshToken: string
  ): Promise<RefreshTokenGraphQLResponse> {
    return await axiosGraph<RefreshTokenGraphQLResponse>(
      REFRESH_TOKEN_MUTATION,
      { refreshToken }
    );
  }

  async checkLoginExists(login: string): Promise<LoginExistsGraphQLResponse> {
    return await axiosGraph<LoginExistsGraphQLResponse>(LOGIN_EXISTS_QUERY, {
      login,
    });
  }

  async getUserInfo(): Promise<UserInfoGraphQLResponse> {
    return await axiosGraph<UserInfoGraphQLResponse>(GET_USER_INFO_QUERY);
  }

  async logout(input: LogoutInput): Promise<void> {
    await axiosGraph<void>(LOGOUT_MUTATION, input);
  }

  async addCalories(limit: number): Promise<AddCalorieLimitGraphQLResponse> {
    const res = await axiosGraph<AddCalorieLimitGraphQLResponse>(ADD_CALORIE_LIMIT_MUTATION, {limit});
    return res;
  }
}

export default new AuthRepository();
