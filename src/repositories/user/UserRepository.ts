import {axiosGraph} from "../../utils/axios";
import {
    LOGIN_EXISTS_QUERY,
    GET_USER_INFO_QUERY,
    ADD_CALORIE_LIMIT_MUTATION,
    GET_CALORIE_LIMIT_BY_DATE_QUERY, CHANGE_USER_LOGIN_MUTATION, DELETE_USER_MUTATION,
} from "../../utils/gql";
import type {
    LoginExistsGraphQLResponse,
    UserInfoGraphQLResponse,
    AddCalorieLimitGraphQLResponse,
    GetCalorieLimitByDateGraphQLResponse, ChangeLoginGraphQLResponse,
} from "../../utils/types";
import type {IUserRepository} from "./IUserRepository";

export class UserRepository implements IUserRepository {
    async addCalories(limit: number): Promise<AddCalorieLimitGraphQLResponse> {
        const res = await axiosGraph<AddCalorieLimitGraphQLResponse>(
            ADD_CALORIE_LIMIT_MUTATION,
            {limit}
        );
        return res;
    }

    async checkLoginExists(login: string): Promise<LoginExistsGraphQLResponse> {
        return await axiosGraph<LoginExistsGraphQLResponse>(LOGIN_EXISTS_QUERY, {
            login,
        });
    }

    async getUserInfo(): Promise<UserInfoGraphQLResponse> {
        return await axiosGraph<UserInfoGraphQLResponse>(GET_USER_INFO_QUERY);
    }

    async getCalorieLimitByDate(
        date: string
    ): Promise<GetCalorieLimitByDateGraphQLResponse> {
        const res = await axiosGraph<GetCalorieLimitByDateGraphQLResponse>(
            GET_CALORIE_LIMIT_BY_DATE_QUERY,
            {date}
        );
        return res;
    }

    async changeLogin(login: string): Promise<ChangeLoginGraphQLResponse> {
        return await axiosGraph<ChangeLoginGraphQLResponse>(CHANGE_USER_LOGIN_MUTATION, {login});
    }

    async deleteUser(): Promise<boolean> {
        return await axiosGraph<boolean>(DELETE_USER_MUTATION);
    }
}

export default new UserRepository();
