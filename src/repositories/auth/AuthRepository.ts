import {axiosGraph} from "../../utils/axios";
import {
    LOGIN_MUTATION,
    REGISTER_MUTATION,
    REFRESH_TOKEN_MUTATION,
    LOGOUT_MUTATION,
} from "../../utils/gql";
import type {
    LoginGraphQLResponse,
    RefreshTokenGraphQLResponse,
    RegisterGraphQLResponse,
    LoginInput,
    RegisterInput,
    LogoutInput,
} from "../../utils/types";
import type {IAuthRepository} from "./IAuthRepository";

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
            {refreshToken}
        );
    }

    async logout(input: LogoutInput): Promise<void> {
        await axiosGraph<void>(LOGOUT_MUTATION, input);
    }
}

export default new AuthRepository();
