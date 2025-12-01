import type {
  LoginExistsGraphQLResponse,
  UserInfoGraphQLResponse,
  GetCalorieLimitByDateGraphQLResponse,
  AddCalorieLimitGraphQLResponse,
} from "../../utils/types";

export interface IUserRepository {
  addCalories(limit: number): Promise<AddCalorieLimitGraphQLResponse>;

  checkLoginExists(login: string): Promise<LoginExistsGraphQLResponse>;

  getUserInfo(): Promise<UserInfoGraphQLResponse>;

  getCalorieLimitByDate(
    date: string
  ): Promise<GetCalorieLimitByDateGraphQLResponse>;
}
