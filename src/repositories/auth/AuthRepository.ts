import { axiosGraph } from "../../utils/axios";
import { LOGIN_MUTATION, REGISTER_MUTATION } from "../../utils/gql";
import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
} from "../../utils/types";
import type { IAuthRepository } from "./IAuthRepository";

export class AuthRepository implements IAuthRepository {
  async login(input: LoginInput): Promise<AuthResponse> {
    return await axiosGraph<AuthResponse>(LOGIN_MUTATION, input);
  }

  async register(input: RegisterInput): Promise<AuthResponse> {
    return await axiosGraph<AuthResponse>(REGISTER_MUTATION, input);
  }

  async logout(): Promise<void> {
    await axiosGraph("", {});
  }
}

export default new AuthRepository();
