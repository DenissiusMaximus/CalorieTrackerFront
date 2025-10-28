import { axiosGraph } from "../../utils/axios";
import {
  LOGIN_MUTATION,
  REGISTER_MUTATION,
  REFRESH_TOKEN_MUTATION,
  LOGIN_EXISTS_QUERY,
} from "../../utils/gql";
import type {
  LoginGraphQLResponse,
  RefreshTokenGraphQLResponse,
  RegisterGraphQLResponse,
  LoginInput,
  RegisterInput,
  LoginExistsGraphQLResponse,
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
}

export default new AuthRepository();
