import type {
    LoginGraphQLResponse,
    RefreshTokenGraphQLResponse,
    RegisterGraphQLResponse,
    LoginExistsGraphQLResponse,
    LoginInput,
    RegisterInput,
    UserInfoGraphQLResponse,
    LogoutInput, GetCalorieLimitByDateGraphQLResponse,
} from "../../utils/types";

export interface IAuthRepository {
    login(input: LoginInput): Promise<LoginGraphQLResponse>;

    register(input: RegisterInput): Promise<RegisterGraphQLResponse>;

    refreshToken(refreshToken: string): Promise<RefreshTokenGraphQLResponse>;

    checkLoginExists(login: string): Promise<LoginExistsGraphQLResponse>;

    getUserInfo(): Promise<UserInfoGraphQLResponse>;

    logout(input: LogoutInput): Promise<void>;

    getCalorieLimitByDate(date: string): Promise<GetCalorieLimitByDateGraphQLResponse>;
}
